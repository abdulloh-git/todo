import { useContext, useState } from "react";
import { Bounce, Flip, Slide, toast } from "react-toastify";
import { v4 } from "uuid";
import { TodoContext } from "../context/todoContext";
import { useTranslation } from "react-i18next";
const Modal = ({ isEdit, editNote }) => {
  const { t } = useTranslation();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { addOrChangeNoteHandler, closeModal } = useContext(TodoContext);
  const add = () => {
    if (title.length > 2 && content.length > 2) {
      const item = {
        id: editNote?.id ?? v4(),
        title: title,
        desc: content,
        date: new Date().toLocaleDateString(),
      };
      if (editNote && isEdit) {
        item.changed = true;
      }
      addOrChangeNoteHandler(item);
      setTitle("");
      setContent("");
      closeModal();
      if (editNote) {
        toast.info(t("noteWasEdit"), {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Flip,
        });
      } else {
        toast.success(t("noteWasAdded"), {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      }
    } else {
      toast.error(t("error"), {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Slide,
      });
    }
  };
  return (
    <div className="modal" onClick={() => closeModal()}>
      <div className="modal__block" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__block-title">
          {!isEdit ? "Добавить заметку" : "Изменить заметку"}
        </h2>
        <div className="modal__block-friends">
          <label>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <span>Title</span>
          </label>
          <label>
            <input
              type="text"
              placeholder="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <span>Content</span>
          </label>
        </div>
        <div className="modal__block-btns">
          <button
            className="modal__block-btns-btn red"
            onClick={() => closeModal()}
          >
            Отмена
          </button>
          <button
            className="modal__block-btns-btn purple"
            onClick={() => add()}
          >
            {!isEdit ? t("add") : t("change")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
