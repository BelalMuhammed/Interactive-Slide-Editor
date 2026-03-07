// import api from "../api/axiosConfig";

// export const login = async (credentials: { email: string; password: any }) => {
//   const response = await api.post(`/login`, credentials);

//   if (response.data.status === "success" && response.data.token) {
//     localStorage.setItem("token", response.data.token);

//     localStorage.setItem("user", JSON.stringify(response.data.user));

//     return response.data;
//   }

//   return response.data;
// };

// export const logout = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
// };

import api from "../api/axiosConfig";

export const login = async (credentials: { email: string; password: any }) => {
  // 1. نجلب بيانات اللوجن المخزنة في الـ Mock API عن طريق GET
  const response = await api.get(`/login`);

  // بيانات الـ API (حسب الـ JSON اللي بعتهولي قبل كدة)
  const apiLoginData = response.data;

  // 2. نقارن البيانات المدخلة بالبيانات "المشفرة" في الـ JSON
  // بنقارن الايميل belalmuhammad950@gmail.com والباسورد SecureP@ssw0rd123
  if (
    credentials.email === apiLoginData.credentials.email &&
    credentials.password === apiLoginData.credentials.password
  ) {
    // 3. لو متطابقين، بننفذ عملية اللوجن ونخزن البيانات
    localStorage.setItem("token", apiLoginData.token);
    localStorage.setItem("user", JSON.stringify(apiLoginData.user));

    // بنرجع الـ response الأصلي بس بنضيف عليه status success عشان الـ slice يكمل
    return {
      status: "success",
      token: apiLoginData.token,
      user: apiLoginData.user,
    };
  } else {
    // 4. لو مش متطابقين، بنرمي خطأ (Error) عشان الـ catch في الـ Slice يمسكه
    throw new Error("Invalid credentials");
  }
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
