import {
  prepare,
  json,
  body,
  sameOrigin,
  redisReady,
  redis,
  rate,
  configured,
  passwordOK,
  issue,
  authenticated,
  cookie,
  SESSION_AGE,
  eventFrom,
  record,
  dateKeys,
  PREFIX,
  summarize,
  DAY_LIMIT,
} from "../server/ha-core.mjs";

export default async function handler(req, res) {
  prepare(res);

  // Allow POST requests only
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");

    return json(res, 405, {
      error: "Use POST.",
    });
  }

  // Same-origin protection
  if (!sameOrigin(req)) {
    return json(res, 403, {
      error: "Same-origin requests only.",
    });
  }

  // Validate request body
  const b = body(req);

  if (!b) {
    return json(res, 400, {
      error: "Invalid request.",
    });
  }

  try {
    // ========================================
    // VISITOR EVENT TRACKING
    // ========================================

    if (b.action === "event") {
      if (!redisReady()) {
        return json(res, 503, {
          error: "Analytics not configured.",
        });
      }

      // Respect privacy preferences
      if (
        req.headers["sec-gpc"] === "1" ||
        req.headers.dnt === "1"
      ) {
        return json(res, 200, {
          recorded: false,
        });
      }

      const event = eventFrom(b, req.headers);

      if (!event) {
        return json(res, 400, {
          error: "Invalid event.",
        });
      }

      return json(res, 200, {
        recorded: (await record(event)) === 1,
      });
    }

    // ========================================
    // ADMIN LOGOUT
    // ========================================

    if (b.action === "logout") {
      cookie(req, res);

      return json(res, 200, {
        ok: true,
      });
    }

    // ========================================
    // CONFIGURATION VALIDATION
    // ========================================

    if (!configured() || !redisReady()) {
      console.warn(
        "[HA Analytics] Runtime configuration:",
        {
          ADMIN_PASSWORD_LENGTH: (
            process.env.HA_ADMIN_PASSWORD || ""
          ).length,

          ADMIN_PASSWORD_VALID:
            (process.env.HA_ADMIN_PASSWORD || "")
              .length >= 16,

          SESSION_SECRET_VALID:
            (process.env.HA_SESSION_SECRET || "")
              .length >= 32,

          REDIS_URL_PRESENT: Boolean(
            process.env.UPSTASH_REDIS_REST_URL
          ),

          REDIS_TOKEN_PRESENT: Boolean(
            process.env.UPSTASH_REDIS_REST_TOKEN
          ),

          ADMIN_CONFIGURED: configured(),

          REDIS_READY: redisReady(),
        }
      );

      return json(res, 503, {
        error:
          "Admin or database environment variables are missing.",
      });
    }

    // ========================================
    // ADMIN LOGIN
    // ========================================

    if (b.action === "login") {
      // Prevent excessive login attempts
      if (!(await rate("admin-login", 15, 600))) {
        return json(res, 429, {
          error:
            "Too many login attempts. Try again later.",
        });
      }

      // Verify administrator password
      if (!passwordOK(b.password)) {
        return json(res, 401, {
          error: "Invalid password.",
        });
      }

      // Create secure signed session
      cookie(req, res, issue(), SESSION_AGE);

      return json(res, 200, {
        ok: true,
      });
    }

    // ========================================
    // AUTHENTICATION PROTECTION
    // ========================================

    if (!authenticated(req)) {
      return json(res, 401, {
        error: "Sign in to view analytics.",
      });
    }

    // Validate dashboard action
    if (b.action !== "data") {
      return json(res, 400, {
        error: "Unknown action.",
      });
    }

    // ========================================
    // FETCH ANALYTICS DATA
    // ========================================

    const days = dateKeys(
      b.days === 1 ? 1 : 7
    );

    const lists = await redis(
      days.map((date) => [
        "LRANGE",
        PREFIX + "events:" + date,
        0,
        DAY_LIMIT - 1,
      ]),
      true
    );

    // Parse visitor activity records
    const events = lists.flatMap((list) =>
      (Array.isArray(list) ? list : []).flatMap(
        (item) => {
          try {
            const event =
              typeof item === "string"
                ? JSON.parse(item)
                : item;

            return event &&
              typeof event.time === "string" &&
              typeof event.session === "string"
              ? [event]
              : [];
          } catch {
            return [];
          }
        }
      )
    );

    // Return dashboard statistics
    return json(res, 200, {
      ...summarize(events, days),

      cappedDays: days.filter(
        (_, index) =>
          lists[index]?.length >= DAY_LIMIT
      ),

      days: days.length,
    });
  } catch {
    return json(res, 503, {
      error:
        "Analytics service temporarily unavailable.",
    });
  }
}