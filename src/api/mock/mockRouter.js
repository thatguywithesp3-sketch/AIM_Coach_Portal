const HARDCODED_CLUB_ID = "6904a5c7457394b8e39d4307";
const ALWAYS_DUMMY_MODE = true;

const nowIso = () => new Date().toISOString();

const dummyTeams = [
  { _id: "team-1", id: "team-1", name: "ISM DIA U10", playerCount: 14, coachCount: 2, status: "Active" },
  { _id: "team-2", id: "team-2", name: "ISM DIA BLUE", playerCount: 16, coachCount: 2, status: "Active" },
  { _id: "team-3", id: "team-3", name: "Desert Falcons", playerCount: 18, coachCount: 3, status: "Active" },
];

const dummyPlayers = [
  { id: "player-1", _id: "player-1", name: "Ethan Hayes", email: "ethan@example.com", gender: "Male", age: 11, teamId: "team-1", profilePicture: "" },
  { id: "player-2", _id: "player-2", name: "Hank McGovan", email: "hank@example.com", gender: "Male", age: 12, teamId: "team-2", profilePicture: "" },
  { id: "player-3", _id: "player-3", name: "Olivia Carter", email: "olivia@example.com", gender: "Female", age: 11, teamId: "team-1", profilePicture: "" },
];

const dummyInvitations = [
  {
    _id: "inv-1",
    email: "newplayer1@example.com",
    name: "New Player One",
    gender: "Male",
    status: "pending",
    createdAt: nowIso(),
    expiresAt: nowIso(),
    token: "dummy-token-1",
    invitationUrl: `${window.location?.origin || ""}/signup?token=dummy-token-1`,
    consentInfo: { ageCategory: "13_to_18", consentStatus: "pending", consentToken: "consent-1", playerSignupToken: "signup-1", playerSignupCompleted: false },
  },
  {
    _id: "inv-2",
    email: "accepted@example.com",
    name: "Accepted Player",
    gender: "Female",
    status: "accepted",
    createdAt: nowIso(),
    expiresAt: nowIso(),
    token: "dummy-token-2",
    autoAccepted: true,
    onboardingStatus: "in_progress",
    onboardingToken: "onboard-2",
  },
];

const dummyMissions = [
  { _id: "mission-1", title: "Sprint Technique", description: "Improve acceleration mechanics", status: "active" },
  { _id: "mission-2", title: "Ball Control Mastery", description: "100 controlled touches", status: "active" },
];

const dummyChallenges = [
  { _id: "challenge-1", title: "Weekly Cone Weave", participants: 24, status: "active" },
  { _id: "challenge-2", title: "First Touch Challenge", participants: 17, status: "active" },
];

const dummyMessages = [
  { _id: "msg-1", message: "Welcome team! Training starts at 6 PM.", content: "Welcome team! Training starts at 6 PM.", createdAt: nowIso(), sender: { _id: "coach-1", name: "Coach Mike" } },
  { _id: "msg-2", message: "Bring cones and bibs.", content: "Bring cones and bibs.", createdAt: nowIso(), sender: { _id: "coach-1", name: "Coach Mike" } },
];

const success = (data = {}) => ({ success: true, data });

const normalizeUrl = (url = "") => {
  if (!url) return "/";
  let clean = String(url);
  clean = clean.replace(/^https?:\/\/[^/]+/i, "");
  clean = clean.replace(/^\/api\/v1/, "");
  clean = clean.replace(/^\/api/, "");
  return clean.startsWith("/") ? clean : `/${clean}`;
};

const parseData = (data) => {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
};

const getRouteData = ({ method, url, data }) => {
  const path = normalizeUrl(url);
  const body = parseData(data);
  const clubIdMatch = path.match(/\/clubs\/([^/]+)/);
  const clubId = clubIdMatch?.[1] || HARDCODED_CLUB_ID;

  if (method === "get" && path.includes("/clubs/") && path.endsWith("/dashboard")) {
    return success({
      stats: {
        teamCount: 3,
        coachCount: 6,
        playerCount: 61,
        activeTeams: 3,
        drills: { totalUploaded: 72, awaitingAnnotation: 5, readyForProcessing: 18, analysed: 49, uniqueUsers: 38 },
      },
      highlights: {
        topPerformer: { name: "Ethan Hayes", level: "Level 1, Platinum" },
        mostImproved: { name: "Hank McGovan", level: "Level 1, Platinum" },
        mostAttemptedDrill: { name: "7 CONE WEAVE", count: 37 },
      },
      teams: dummyTeams,
      recentActivity: [
        { id: "act-1", type: "drill_completed", message: "<strong>Ethan Hayes</strong> completed 7 CONE WEAVE", time: "2 min ago" },
        { id: "act-2", type: "personal_best", message: "<strong>Olivia Carter</strong> set a new personal best", time: "8 min ago" },
      ],
    });
  }

  if (method === "get" && path === `/clubs/${clubId}`) {
    return success({
      _id: clubId,
      name: "Desert Falcons Academy",
      settings: { branding: { badgeUrl: "", heroImageUrl: "" } },
    });
  }

  if (method === "get" && path.endsWith("/teams")) return success(dummyTeams);
  if (method === "get" && /^\/teams\/[^/]+$/.test(path)) {
    const teamId = path.split("/")[2];
    return success({
      _id: teamId,
      id: teamId,
      name: dummyTeams.find((t) => t.id === teamId)?.name || "ISM DIA U10",
      roster: dummyPlayers,
      coaches: [{ _id: "coach-1", name: "Coach Mike" }, { _id: "coach-2", name: "Coach Sarah" }],
      stats: { wins: 12, losses: 3, draws: 2 },
    });
  }

  if (method === "get" && path === "/teams") return success(dummyTeams);
  if (method === "get" && path.startsWith("/coach/players")) return success(dummyPlayers);
  if (method === "get" && path.endsWith("/players")) return success(dummyPlayers);
  if (method === "get" && path.includes("/invitations/stats")) {
    return success({ total: dummyInvitations.length, pending: 1, accepted: 1, expired: 0, cancelled: 0 });
  }
  if (method === "get" && path.includes("/invitations")) return success(dummyInvitations);

  if (method === "post" && path === "/auth/login") {
    return success({
      accessToken: "dummy-access-token",
      refreshToken: "dummy-refresh-token",
      user: {
        _id: "user-1",
        name: "Head Coach",
        email: "headcoach@sk.com",
        primaryRole: "coach",
        roles: [{ role: "coach" }, { role: "club_manager" }],
        activeContext: { type: "club", clubId: HARDCODED_CLUB_ID, clubName: "Desert Falcons Academy", role: "club_manager" },
      },
    });
  }

  if (method === "post" && path === "/auth/refresh") return success({ accessToken: "dummy-access-token-refreshed" });
  if (method === "get" && path.includes("/contexts")) {
    return success({
      contexts: [
        { type: "club", clubId: HARDCODED_CLUB_ID, clubName: "Desert Falcons Academy", role: "club_manager" },
      ],
    });
  }

  if (method === "get" && path.includes("/players/dashboard/stats")) {
    return success({ totalDrills: 14, completedChallenges: 6, currentStreak: 9 });
  }
  if (method === "get" && path.includes("/players/activity/recent")) {
    return success([
      { _id: "activity-1", message: "Completed 7 CONE WEAVE", createdAt: nowIso() },
      { _id: "activity-2", message: "New personal best in sprint drill", createdAt: nowIso() },
    ]);
  }
  if (method === "get" && path.includes("/players/drills/current-level")) {
    return success({
      level: "Level 1",
      drills: [
        { _id: "drill-1", name: "7 CONE WEAVE", status: "ready" },
        { _id: "drill-2", name: "FIRST TOUCH CONTROL", status: "ready" },
      ],
    });
  }
  if (method === "get" && path.includes("/players/drills")) {
    return success({
      drills: [
        { _id: "drill-run-1", drillName: "7 CONE WEAVE", score: 86, createdAt: nowIso() },
        { _id: "drill-run-2", drillName: "FIRST TOUCH CONTROL", score: 91, createdAt: nowIso() },
      ],
      total: 2,
    });
  }
  if (method === "get" && path.includes("/players/chats")) {
    return success({ chats: [{ _id: "chat-1", title: "Technique tips", createdAt: nowIso() }] });
  }
  if (method === "get" && path.includes("/players/teams")) return success(dummyTeams);

  if (method === "get" && path.includes("/missions")) return success({ missions: dummyMissions, total: dummyMissions.length });
  if (method === "get" && path.includes("/challenges")) return success({ challenges: dummyChallenges, total: dummyChallenges.length });

  if (method === "get" && path.includes("/teams/") && path.includes("/messages")) {
    return success({
      messages: [
        { _id: "msg-1", text: "Welcome team! Training starts at 6 PM.", createdAt: nowIso(), sender: { name: "Coach Mike" } },
        { _id: "msg-2", text: "Bring cones and bibs.", createdAt: nowIso(), sender: { name: "Coach Mike" } },
      ],
      pagination: { page: 1, limit: 50, total: 2 },
    });
  }
  if (method === "get" && path === "/messages") {
    return success({ conversations: dummyMessages, unreadCount: 3 });
  }
  if (method === "post" && path.includes("/messages")) {
    const text = body.text || body.message || "Dummy message";
    return success({ _id: `msg-${Date.now()}`, message: text, content: text, createdAt: nowIso(), sender: { name: "You" } });
  }
  if (method === "delete" && path.includes("/messages/")) return success({ deleted: true });

  if (method === "get" && path.includes("/chat/members")) {
    return success([{ _id: "u1", name: "Coach Mike" }, { _id: "u2", name: "Ethan Hayes" }]);
  }

  if (method === "post" && path.includes("profile-picture-upload-url")) {
    return success({
      uploadUrl: "https://example.com/mock-upload",
      publicUrl: "https://picsum.photos/200",
      filepath: "mock/path/image.jpg",
      playerId: body.playerId || "player-1",
    });
  }

  if (method === "post" && path.includes("/players/batch/profile-picture-upload-urls")) {
    const images = body.images || [];
    return success(
      images.map((img, idx) => ({
        playerId: img.playerId || `player-${idx + 1}`,
        uploadUrl: "https://example.com/mock-upload",
        publicUrl: `https://picsum.photos/seed/player${idx}/200`,
      }))
    );
  }

  if (method === "put" && path.includes("/players/batch/profile-pictures")) {
    const updates = body.updates || [];
    return success({ success: updates.length, failed: 0, errors: [] });
  }

  if (method === "post" && path.includes("/uploads/batch/presigned-urls")) {
    const videos = body.videos || [];
    return success({
      uploadUrls: videos.map((v, i) => ({
        fileName: v.fileName || `file-${i}.jpg`,
        uploadUrl: "https://example.com/mock-upload",
        publicUrl: `https://picsum.photos/seed/upload${i}/300`,
      })),
    });
  }

  if (method === "get" && path.includes("/onboarding/validate/")) {
    return success({
      playerName: "Demo Player",
      clubName: "Desert Falcons Academy",
      teamName: "ISM DIA U10",
      token: path.split("/").pop(),
    });
  }
  if (path.includes("/invitations/pending")) {
    return success([
      { _id: "pending-1", type: "player", token: "pending-token-1", email: "playerinvite@example.com", status: "pending" },
    ]);
  }

  if (path.includes("/app/signup/")) {
    return success({
      consent: { status: "pending", parentName: "Demo Parent", childName: "Demo Child" },
      parent: { exists: false },
      completed: true,
      token: "dummy-consent-token",
    });
  }

  if (path.includes("/superadmin/")) {
    return success({
      stats: { users: 124, clubs: 9, drills: 482, activeJobs: 6 },
      users: dummyPlayers,
      drills: [{ _id: "d-1", title: "7 Cone Weave", status: "active" }],
      reports: [{ _id: "r-1", title: "Weekly Usage Report" }],
    });
  }

  // Common create/update/delete defaults for app CRUD screens.
  if (method === "post") {
    return success({ _id: `created-${Date.now()}`, created: true, ...body });
  }
  if (method === "put" || method === "patch") {
    return success({ updated: true, ...body });
  }
  if (method === "delete") {
    return success({ deleted: true });
  }

  // Safe fallback for all unhandled endpoints
  return success({
    items: [],
    records: [],
    stats: {},
    message: "Dummy mode fallback response",
  });
};

const toAxiosResponse = (config, payload, status = 200) => ({
  data: payload,
  status,
  statusText: "OK",
  headers: {},
  config,
  request: {},
});

export const mockAxiosAdapter = async (config) => {
  const method = (config.method || "get").toLowerCase();
  const payload = getRouteData({
    method,
    url: config.url,
    data: config.data,
    params: config.params,
  });
  return toAxiosResponse(config, payload, 200);
};

export const getMockApiResult = ({ method = "get", url = "/", data = null, params = null } = {}) =>
  getRouteData({ method: method.toLowerCase(), url, data, params });

const createFetchLikeResponse = (payload, status = 200) => {
  const textPayload = JSON.stringify(payload);
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? "OK" : "ERROR",
    headers: { get: () => "application/json" },
    json: async () => payload,
    text: async () => textPayload,
    clone() {
      return createFetchLikeResponse(payload, status);
    },
  };
};

export const mockFetchResponse = async (url, options = {}) => {
  const method = (options.method || "GET").toLowerCase();
  const payload = getRouteData({
    method,
    url,
    data: options.body || null,
    params: null,
  });
  return createFetchLikeResponse(payload, 200);
};

export { ALWAYS_DUMMY_MODE, HARDCODED_CLUB_ID };
