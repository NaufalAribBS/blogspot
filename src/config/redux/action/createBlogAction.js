import axios from "axios";

export const setForm = (formType, formValue) => {
  return { type: "SET_FORM_DATA", formType, formValue };
};

export const setImgPreview = (payload) => {
  return { type: "SET_IMG_PREVIEW", payload };
};

export const postToAPI = (form) => {
  const data = new FormData();
  data.append("tittle", form.tittle);
  data.append("body", form.body);
  data.append("images", form.images);

  axios
    .post("http://localhost:4000/v1/blog/post", data, {
      headers: {
        "content-type": "multipart/form-data",
      },
    })
    .then((res) => {
      console.log("post success", res);
    })
    .catch((err) => {
      if (err.response) {
        console.log("err status", err.response.status);
        console.log("err data", err.response.data);
      } else {
        console.log("err", err.message);
      }
    });
};

export const updateToAPI = (form, id) => {
  const data = new FormData();
  data.append("tittle", form.tittle);
  data.append("body", form.body);
  data.append("images", form.images);

  axios
    .put(`http://localhost:4000/v1/blog/post/${id}`, data, {
      headers: {
        "content-type": "multipart/form-data",
      },
    })
    .then((res) => {
      console.log("Update success", res);
    })
    .catch((err) => {
      if (err.response) {
        console.log("err status", err.response.status);
        console.log("err data", err.response.data);
      } else {
        console.log("err", err.message);
      }
    });
};
