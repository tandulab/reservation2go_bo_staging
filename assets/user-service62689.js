
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="b65eec7c-e844-5106-8bbf-d18aaa4483a1")}catch(e){}}();
import{a5 as s}from"./index62689.js";class c{static async fetchUsers(t){return await s.get("/users",{params:t})}static async fetchUserDetail(t){return await s.get(`/users/${t}`)}static async createUser(t){return await s.post("/users",t)}static async updateUser(t,a){return await s.patch(`/users/${t}`,a)}}export{c as U};

//# debugId=b65eec7c-e844-5106-8bbf-d18aaa4483a1
