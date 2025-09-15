import type { InjectionKey } from "vue";
import type { Router } from "vue-router";

export type UserInfo = { id: string; name: string; roles: string[] };
export interface AuthAPI {
  isLoggedIn(): boolean;
  currentUser(): UserInfo | null;
  getAccessToken(): string | null;
  login(payload: Record<string, any>): Promise<void>;
  logout(): Promise<void>;
  hasRole(role: string): boolean;
  hasAnyRole(roles: string[]): boolean;
}
export const AUTH_API_SYMBOL: InjectionKey<AuthAPI> = Symbol("AUTH_API");
let _api: AuthAPI | null = null;
export function setAuthAPI(a: AuthAPI){ _api = a; }
export function getAuthAPI(): AuthAPI { if(!_api) throw new Error("Auth not init"); return _api; }
export function provideAuth(app: any, api: AuthAPI){ app.provide(AUTH_API_SYMBOL, api); setAuthAPI(api); }
export function installAuthGuard(router: Router){
  router.beforeEach((to,_from,next)=>{
    const auth=getAuthAPI();
    if(to.meta?.requiresAuth && !auth.isLoggedIn())
      return next({ name:"login", query:{ redirect: to.fullPath }});
    const roles=(to.meta?.roles as string[])||[];
    if(roles.length && !auth.hasAnyRole(roles)) return next({ name:"forbidden" });
    next();
  });
}
export function createPlatformAuth(): AuthAPI {
  let t: string | null = null; let u: UserInfo | null = null;
  return {
    isLoggedIn:()=>!!t, currentUser:()=>u, getAccessToken:()=>t,
    async login(p){ t="platform-token"; u={id:"u1", name:p?.username??"Platform", roles:["user"]}; },
    async logout(){ t=null; u=null; },
    hasRole:r=>!!u?.roles.includes(r), hasAnyRole:rs=>rs.some(r=>u?.roles.includes(r))
  };
}
