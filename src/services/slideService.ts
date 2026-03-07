import api from "../api/axiosConfig";

export const slideService = {
  // جلب كل السلايدات مع دعم البحث والترقيم
  fetchSlides: async (params: { page?: number; name?: string }) => {
    // json-server بيستخدم _page و q للبحث
    const response = await api.get("/slides-of-designer", {
      params: {
        _page: params.page,
        q: params.name,
      },
    });
    return response.data;
  },

 

  fetchSlidesExtended: async (params: {
    page?: number;
    limit?: number;
    name?: string;
  }) => {
    const response = await api.get("/slides-of-designer", {
      params: {
        // نبعت الباراميترز فقط لو ليها قيمة
        _page: params.page || undefined,
        _limit: params.limit || undefined,
        name_like: params.name || undefined, // name_like أفضل من q للبحث في الحقول المحددة
      },
    });
    return response;
  },

  // جلب بيانات سلايد واحد
  fetchSlideById: async (id: string) => {
    const response = await api.get(`/slides-of-designer/${id}`);
    return response.data;
  },

  // جلب الميديا وفلترتها
  fetchMultimedia: async (slideId: string, type: string) => {
    const response = await api.get(`/media-of-slide/${slideId}`);
    // بنفلتر هنا لو الـ API مش بيفلتر
    const media = response.data.medias || [];
    return media.filter((m: any) => m.type === type);
  },

  // تحديث عنصر
  updateSlideElement: async (
    slideId: string,
    elementId: string,
    updates: any,
  ) => {
    const response = await api.patch(`/elements/${elementId}`, updates);
    return response.data;
  },
};
