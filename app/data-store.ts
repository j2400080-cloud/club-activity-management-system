export type Role = "Admin" | "Player";
export type AttendanceAnswer = "参加" | "不参加";
export type NotificationType =
  | "schedule_created"
  | "schedule_updated"
  | "result_added"
  | "announcement_added"
  | "attendance_required"
  | "deadline_soon"
  | "reminder";

export type NotificationPreferences = Record<NotificationType, boolean>;

export type UserAccount = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  number?: number;
  position?: string;
  notificationPreferences: NotificationPreferences;
};

export type ActivityEvent = {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  place: string;
  details: string;
  attendanceRequired: boolean;
  deadline: string;
  category: "練習" | "公式戦" | "トレーニング" | "その他";
  createdAt: string;
  updatedAt: string;
};

export type Announcement = {
  id: string;
  title: string;
  postedAt: string;
  authorId: string;
  body: string;
  relatedType?: "event" | "result";
  relatedId?: string;
};

export type AnnouncementRead = {
  userId: string;
  announcementId: string;
  readAt: string;
};

export type AppNotification = {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  target?: "カレンダー" | "出欠確認" | "お知らせ" | "大会戦績";
  relatedId?: string;
};

export type MatchResult = {
  id: string;
  tournament: string;
  date: string;
  opponent: string;
  teamScore: number;
  opponentScore: number;
  details: string;
};

export type Player = {
  id: string;
  name: string;
  number: number;
  position: string;
};

export type PlayerMatchStat = {
  id: string;
  matchId: string;
  playerId: string;
  shots: number;
  goals: number;
  shotsFaced: number;
  saves: number;
};

export type PlayerAggregate = {
  games: number;
  shots: number;
  goals: number;
  shotsFaced: number;
  saves: number;
  rate: number;
};

export type AppSettings = {
  appName: string;
  teamName: string;
  season: string;
  defaultPlace: string;
};

export type AppData = {
  schemaVersion: 5;
  users: UserAccount[];
  events: ActivityEvent[];
  attendance: Record<string, Record<string, AttendanceAnswer>>;
  announcements: Announcement[];
  announcementReads: AnnouncementRead[];
  notifications: AppNotification[];
  results: MatchResult[];
  players: Player[];
  playerMatchStats: PlayerMatchStat[];
  settings: AppSettings;
};

const ALL_ON: NotificationPreferences = {
  schedule_created: true,
  schedule_updated: true,
  result_added: true,
  announcement_added: true,
  attendance_required: true,
  deadline_soon: true,
  reminder: true,
};

const preference = (): NotificationPreferences => ({ ...ALL_ON });

export const STORAGE_KEY = "clubsync.app-data.v5";
const LEGACY_V4_STORAGE_KEY = "clubsync.app-data.v4";
const LEGACY_V3_STORAGE_KEY = "clubsync.app-data.v3";
export const SESSION_KEY = "clubsync.session-user.v1";

export function createSeedData(): AppData {
  const users: UserAccount[] = [
    { id: "u-admin", name: "塩川 順也", email: "admin@clubsync.jp", password: "admin123", role: "Admin", number: 1, position: "GK", notificationPreferences: preference() },
    { id: "u-player", name: "田中 陽斗", email: "player@clubsync.jp", password: "player123", role: "Player", number: 7, position: "LB", notificationPreferences: preference() },
    { id: "u-2", name: "佐藤 海斗", email: "sato@clubsync.jp", password: "player123", role: "Player", number: 10, position: "CB", notificationPreferences: preference() },
    { id: "u-3", name: "山本 陸", email: "yamamoto@clubsync.jp", password: "player123", role: "Player", number: 14, position: "RW", notificationPreferences: preference() },
    { id: "u-4", name: "鈴木 悠真", email: "suzuki@clubsync.jp", password: "player123", role: "Player", number: 18, position: "PV", notificationPreferences: preference() },
    { id: "u-5", name: "高橋 蓮", email: "takahashi@clubsync.jp", password: "player123", role: "Player", number: 21, position: "RB", notificationPreferences: preference() },
  ];

  return {
    schemaVersion: 5,
    users,
    events: [
      { id: "event-1", title: "全体練習・紅白戦", date: "2026-08-22", startTime: "13:00", endTime: "16:30", place: "群馬大学 第1体育館", details: "アップ後に攻守別練習を行い、最後の60分は紅白戦を実施します。", attendanceRequired: true, deadline: "2026-08-21T18:00", category: "練習", createdAt: "2026-08-12T09:00:00", updatedAt: "2026-08-12T09:00:00" },
      { id: "event-2", title: "フィジカルトレーニング", date: "2026-08-25", startTime: "17:30", endTime: "19:30", place: "荒牧グラウンド", details: "ランメニューと体幹トレーニング。飲み物を多めに用意してください。", attendanceRequired: true, deadline: "2026-08-24T18:00", category: "トレーニング", createdAt: "2026-08-14T10:00:00", updatedAt: "2026-08-14T10:00:00" },
      { id: "event-3", title: "関東学生リーグ 第2節", date: "2026-08-29", startTime: "11:00", endTime: "13:00", place: "高崎アリーナ", details: "集合は9:00。白・緑両方のユニフォームと学生証を持参してください。", attendanceRequired: true, deadline: "2026-08-26T20:00", category: "公式戦", createdAt: "2026-08-10T08:00:00", updatedAt: "2026-08-18T18:00:00" },
      { id: "event-4", title: "9月ミーティング", date: "2026-09-05", startTime: "15:00", endTime: "16:00", place: "情報学部棟 204", details: "リーグ戦前半の振り返りと9月の練習方針を共有します。", attendanceRequired: false, deadline: "2026-09-04T18:00", category: "その他", createdAt: "2026-08-18T13:00:00", updatedAt: "2026-08-18T13:00:00" },
    ],
    attendance: {
      "event-1": { "u-player": "参加", "u-2": "参加", "u-3": "不参加", "u-4": "参加" },
      "event-2": { "u-2": "参加", "u-3": "参加" },
      "event-3": { "u-player": "参加", "u-2": "参加", "u-4": "不参加" },
    },
    announcements: [
      { id: "announcement-1", title: "リーグ戦第2節の集合時間について", postedAt: "2026-08-18T18:30:00", authorId: "u-admin", body: "8月29日のリーグ戦は9:00に高崎アリーナ正面入口へ集合してください。ユニフォーム、学生証、昼食を忘れずに持参してください。", relatedType: "event", relatedId: "event-3" },
      { id: "announcement-2", title: "夏季休業中の体育館利用ルール", postedAt: "2026-08-15T12:00:00", authorId: "u-admin", body: "夏季休業期間は体育館入口が施錠されています。開始15分前に代表者が解錠するため、遅れる場合はグループへ連絡してください。", relatedType: "event", relatedId: "event-1" },
      { id: "announcement-3", title: "新しい戦績画像テンプレートを追加", postedAt: "2026-08-11T09:20:00", authorId: "u-admin", body: "試合結果からInstagram用の正方形画像を作成できるようになりました。大会戦績画面から利用できます。", relatedType: "result", relatedId: "result-1" },
    ],
    announcementReads: [
      { userId: "u-admin", announcementId: "announcement-2", readAt: "2026-08-16T09:00:00" },
      { userId: "u-player", announcementId: "announcement-3", readAt: "2026-08-12T19:00:00" },
    ],
    notifications: [
      { id: "notification-1", userId: "u-player", type: "deadline_soon", title: "出欠回答の期限が近づいています", message: "フィジカルトレーニングの回答期限は8月24日18:00です。", createdAt: "2026-08-19T08:00:00", read: false, target: "出欠確認", relatedId: "event-2" },
      { id: "notification-2", userId: "u-player", type: "announcement_added", title: "新しいお知らせ", message: "リーグ戦第2節の集合時間について", createdAt: "2026-08-18T18:30:00", read: false, target: "お知らせ", relatedId: "announcement-1" },
      { id: "notification-3", userId: "u-admin", type: "attendance_required", title: "出欠の未回答があります", message: "全体練習・紅白戦に未回答の選手が1人います。", createdAt: "2026-08-19T07:30:00", read: false, target: "出欠確認", relatedId: "event-1" },
    ],
    results: [
      { id: "result-1", tournament: "関東学生リーグ 第1節", date: "2026-08-16", opponent: "埼玉大学", teamScore: 31, opponentScore: 27, details: "後半の速攻でリードを広げ、リーグ初戦を勝利しました。" },
      { id: "result-2", tournament: "夏季交流大会", date: "2026-07-28", opponent: "宇都宮大学", teamScore: 28, opponentScore: 28, details: "終盤に追いつき引き分け。7mスローは5本中4本成功。" },
      { id: "result-3", tournament: "練習試合", date: "2026-07-14", opponent: "信州大学", teamScore: 24, opponentScore: 29, details: "前半のターンオーバーが課題として残りました。" },
    ],
    players: [
      { id: "player-1", name: "塩川 順也", number: 1, position: "GK" },
      { id: "player-2", name: "田中 陽斗", number: 7, position: "LB" },
      { id: "player-3", name: "佐藤 海斗", number: 10, position: "CB" },
      { id: "player-4", name: "山本 陸", number: 14, position: "RW" },
      { id: "player-5", name: "鈴木 悠真", number: 18, position: "PV" },
    ],
    playerMatchStats: [
      { id: "pms-1-1", matchId: "result-1", playerId: "player-1", shots: 0, goals: 0, shotsFaced: 35, saves: 12 },
      { id: "pms-1-2", matchId: "result-2", playerId: "player-1", shots: 0, goals: 0, shotsFaced: 30, saves: 10 },
      { id: "pms-1-3", matchId: "result-3", playerId: "player-1", shots: 0, goals: 0, shotsFaced: 38, saves: 11 },
      { id: "pms-2-1", matchId: "result-1", playerId: "player-2", shots: 11, goals: 8, shotsFaced: 0, saves: 0 },
      { id: "pms-2-2", matchId: "result-2", playerId: "player-2", shots: 9, goals: 7, shotsFaced: 0, saves: 0 },
      { id: "pms-2-3", matchId: "result-3", playerId: "player-2", shots: 8, goals: 6, shotsFaced: 0, saves: 0 },
      { id: "pms-3-1", matchId: "result-1", playerId: "player-3", shots: 9, goals: 7, shotsFaced: 0, saves: 0 },
      { id: "pms-3-2", matchId: "result-2", playerId: "player-3", shots: 8, goals: 7, shotsFaced: 0, saves: 0 },
      { id: "pms-3-3", matchId: "result-3", playerId: "player-3", shots: 8, goals: 6, shotsFaced: 0, saves: 0 },
      { id: "pms-4-1", matchId: "result-1", playerId: "player-4", shots: 10, goals: 8, shotsFaced: 0, saves: 0 },
      { id: "pms-4-2", matchId: "result-2", playerId: "player-4", shots: 9, goals: 7, shotsFaced: 0, saves: 0 },
      { id: "pms-4-3", matchId: "result-3", playerId: "player-4", shots: 8, goals: 6, shotsFaced: 0, saves: 0 },
      { id: "pms-5-1", matchId: "result-1", playerId: "player-5", shots: 9, goals: 8, shotsFaced: 0, saves: 0 },
      { id: "pms-5-2", matchId: "result-2", playerId: "player-5", shots: 8, goals: 7, shotsFaced: 0, saves: 0 },
      { id: "pms-5-3", matchId: "result-3", playerId: "player-5", shots: 8, goals: 6, shotsFaced: 0, saves: 0 },
    ],
    settings: {
      appName: "ClubSync",
      teamName: "群馬大学ハンドボール部",
      season: "2026 関東学生リーグ",
      defaultPlace: "群馬大学 第1体育館",
    },
  };
}

function normalizeMatchStats(results:MatchResult[], players:Player[], source:PlayerMatchStat[]):PlayerMatchStat[] {
  const resultIds = new Set(results.map(result => result.id));
  const playerById = new Map(players.map(player => [player.id, player]));
  const seen = new Set<string>();
  const normalized = source.flatMap(stat => {
    const player = playerById.get(stat.playerId), key = `${stat.matchId}:${stat.playerId}`;
    if (!player || !resultIds.has(stat.matchId) || seen.has(key)) return [];
    seen.add(key);
    const gk = player.position === "GK";
    const shots = Math.max(0, Math.trunc(Number(stat.shots) || 0));
    const goals = Math.max(0, Math.trunc(Number(stat.goals) || 0));
    const shotsFaced = Math.max(0, Math.trunc(Number(stat.shotsFaced) || 0));
    const saves = Math.max(0, Math.trunc(Number(stat.saves) || 0));
    return [{
      ...stat,
      shots: gk ? 0 : Math.max(shots, goals),
      goals: gk ? 0 : goals,
      shotsFaced: gk ? Math.max(shotsFaced, saves) : 0,
      saves: gk ? saves : 0,
    }];
  });

  results.forEach(result => {
    let fieldRows = normalized.filter(stat => stat.matchId === result.id && playerById.get(stat.playerId)?.position !== "GK");
    if (!fieldRows.length && result.teamScore > 0) {
      const fieldPlayer = players.find(player => player.position !== "GK");
      if (fieldPlayer) {
        const row:PlayerMatchStat = { id:`normalized-${result.id}-${fieldPlayer.id}`, matchId:result.id, playerId:fieldPlayer.id, shots:0, goals:0, shotsFaced:0, saves:0 };
        normalized.push(row); fieldRows = [row];
      }
    }
    const difference = Math.max(0, Math.trunc(result.teamScore)) - fieldRows.reduce((sum,row) => sum + row.goals, 0);
    if (difference > 0 && fieldRows.length) {
      fieldRows.forEach((row,index) => {
        const addition = Math.floor(difference / fieldRows.length) + (index < difference % fieldRows.length ? 1 : 0);
        row.goals += addition; row.shots = Math.max(row.shots, row.goals);
      });
    } else if (difference < 0) {
      let excess = -difference;
      [...fieldRows].reverse().forEach(row => { const reduction=Math.min(row.goals,excess);row.goals-=reduction;excess-=reduction; });
    }
  });
  return normalized;
}

function finalizeMigration(base:Omit<AppData,"schemaVersion"|"announcementReads"|"playerMatchStats"> & { announcementReads?:AnnouncementRead[]; playerMatchStats:PlayerMatchStat[] }):AppData {
  const announcementIds = new Set(base.announcements.map(item => item.id));
  const userIds = new Set(base.users.map(item => item.id));
  const announcementReads = (base.announcementReads ?? []).filter(read => userIds.has(read.userId) && announcementIds.has(read.announcementId));
  return { ...base, schemaVersion:5, announcementReads, playerMatchStats:normalizeMatchStats(base.results,base.players,base.playerMatchStats) };
}

export function loadAppData(): AppData {
  if (typeof window === "undefined") return createSeedData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_V4_STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_V3_STORAGE_KEY);
    if (!raw) return createSeedData();
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (parsed.schemaVersion === 5) {
      const current = finalizeMigration(parsed as unknown as AppData);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      return current;
    }
    if (parsed.schemaVersion === 4) {
      const legacy = parsed as unknown as Omit<AppData,"schemaVersion"|"announcementReads"> & { schemaVersion:4 };
      const migrated = finalizeMigration({ ...legacy, announcementReads:[] });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
    if (parsed.schemaVersion === 3) {
      const legacy = parsed as unknown as {
        users: UserAccount[];
        events: ActivityEvent[];
        attendance: Record<string, Record<string, AttendanceAnswer>>;
        announcements: Announcement[];
        notifications: AppNotification[];
        results: MatchResult[];
        players: Array<Player & { games?: number; shots?: number; goals?: number; shotsAgainst?: number; saves?: number }>;
        settings: AppSettings;
      };
      const results = Array.isArray(legacy.results) ? legacy.results : [];
      const players = (legacy.players ?? []).map(({ id, name, number, position }) => ({ id, name, number, position }));
      const split = (total:number,index:number,count:number) => count ? Math.floor(total / count) + (index < total % count ? 1 : 0) : 0;
      const playerMatchStats:PlayerMatchStat[] = [];
      legacy.players?.forEach(player => {
        results.forEach((result,index) => {
          const gk = player.position === "GK";
          playerMatchStats.push({
            id: `migrated-${player.id}-${result.id}`,
            matchId: result.id,
            playerId: player.id,
            shots: gk ? 0 : split(player.shots ?? 0, index, results.length),
            goals: gk ? 0 : split(player.goals ?? 0, index, results.length),
            shotsFaced: gk ? split(player.shotsAgainst ?? 0, index, results.length) : 0,
            saves: gk ? split(player.saves ?? 0, index, results.length) : 0,
          });
        });
      });
      const migrated = finalizeMigration({ ...legacy, players, playerMatchStats, announcementReads:[] });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
    return createSeedData();
  } catch {
    return createSeedData();
  }
}

export function saveAppData(data: AppData) {
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function createId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function resultLabel(result: MatchResult): "WIN" | "LOSE" | "DRAW" {
  if (result.teamScore > result.opponentScore) return "WIN";
  if (result.teamScore < result.opponentScore) return "LOSE";
  return "DRAW";
}

export function calculateRate(numerator:number, denominator:number) {
  return denominator > 0 ? (numerator / denominator) * 100 : 0;
}

export function validateMatchStats(
  result:Pick<MatchResult,"teamScore">,
  stats:Array<Pick<PlayerMatchStat,"playerId"|"shots"|"goals"|"shotsFaced"|"saves">>,
  players:Player[],
) {
  const errors:string[] = [];
  stats.forEach(stat => {
    const player = players.find(item => item.id === stat.playerId);
    if (!player) { errors.push("登録されていない選手の成績が含まれています。"); return; }
    if ([stat.shots,stat.goals,stat.shotsFaced,stat.saves].some(value => !Number.isFinite(value) || value < 0)) {
      errors.push(`${player.name}：成績には0以上の数値を入力してください。`);
    }
    if (player.position === "GK" && stat.saves > stat.shotsFaced) {
      errors.push(`${player.name}：セーブ数は被シュート数を超えることはできません。`);
    }
    if (player.position !== "GK" && stat.goals > stat.shots) {
      errors.push(`${player.name}：得点数はシュート数を超えることはできません。`);
    }
  });
  const playerGoals = stats.reduce((sum,stat) => sum + stat.goals, 0);
  if (result.teamScore !== playerGoals) {
    errors.push(`チームの得点と選手の合計得点が一致していません。チーム得点：${result.teamScore}点 / 選手得点合計：${playerGoals}点`);
  }
  return errors;
}

export function aggregatePlayerStats(player:Player, stats:PlayerMatchStat[]):PlayerAggregate {
  const own = stats.filter(item => item.playerId === player.id);
  const totals = own.reduce((sum,item) => ({
    shots: sum.shots + item.shots,
    goals: sum.goals + item.goals,
    shotsFaced: sum.shotsFaced + item.shotsFaced,
    saves: sum.saves + item.saves,
  }), { shots:0, goals:0, shotsFaced:0, saves:0 });
  const rate = player.position === "GK"
    ? calculateRate(totals.saves, totals.shotsFaced)
    : calculateRate(totals.goals, totals.shots);
  return { games: own.length, ...totals, rate };
}
