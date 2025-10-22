

export type StreakInput = {
    lastActivityDate?: string | null; 
    todayDate?: string;              
    wasActiveToday: boolean;      
    previousStreak: number;   
  };
  
  export type StreakResult = {
    currentStreak: number;
    longestStreak: number | null; 
    activityDateToPersist?: string; 
  };
  
  export function computeStreak({
    lastActivityDate,
    todayDate,
    wasActiveToday,
    previousStreak,
  }: StreakInput): StreakResult {
    const today = todayDate ? new Date(todayDate) : new Date();
    const toISO = (d: Date) => d.toISOString().slice(0, 10);
  
    if (!wasActiveToday) {
      return { currentStreak: previousStreak, longestStreak: null };
    }
  
    const todayISO = toISO(today);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const yesterdayISO = toISO(yesterday);
  
  
    if (!lastActivityDate) {
      return {
        currentStreak: 1,
        longestStreak: null,
        activityDateToPersist: todayISO,
      };
    }
  
  
    if (lastActivityDate === todayISO) {
      return {
        currentStreak: previousStreak > 0 ? previousStreak : 1,
        longestStreak: null,
        activityDateToPersist: todayISO,
      };
    }
  
  
    const next =
      lastActivityDate === yesterdayISO ? previousStreak + 1 : 1;
  
    return {
      currentStreak: next,
      longestStreak: null, 
      activityDateToPersist: todayISO,
    };
  }
  