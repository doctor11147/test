import myAxios from "@/request";

// 用户注册参数接口
export interface UserRegisterParams {
  username: string;
  email: string;
  password: string;
  name: string;
}

// 用户登录参数接口
export interface UserLoginParams {
  username: string;
  password: string;
}

// 用户注销参数接口
export interface UserLogoutParams {
  userId: string;
}

// 用户搜索参数接口
export interface UserSearchParams {
  username: string;
}

/**
 * 用户注册
 * @param params
 */
export const userRegister = async (params: UserRegisterParams) => {
  return myAxios.request({
    url: "/api/user/register",
    method: "POST",
    data: params,
  });
};

/**
 * 用户登录
 * @param params
 */
export const userLogin = async (params: UserLoginParams) => {
  return myAxios.request({
    url: "/api/user/login",
    method: "POST",
    data: params,
  });
};

/**
 * 用户注销
 * @param params
 */
export const userLogout = async (params: UserLogoutParams) => {
  return myAxios.request({
    url: "/api/user/logout",
    method: "POST",
    data: params,
  });
};

/**
 * 获取当前用户
 */
export const getCurrentUser = async () => {
  return myAxios.request({
    url: "/api/user/current",
    method: "GET",
  });
};

/**
 * 获取用户列表
 * @param username
 */
export const searchUsers = async (username: UserSearchParams) => {
  return myAxios.request({
    url: "/api/user/search",
    method: "GET",
    params: {
      username,
    },
  });
};

/**
 * 删除用户
 * @param id
 */
export const deleteUser = async (id: string) => {
  return myAxios.request({
    url: "/api/user/delete",
    method: "POST",
    data: id,
    // 关键点：要传递 JSON 格式的值
    headers: {
      "Content-Type": "application/json",
    },
  });
};
