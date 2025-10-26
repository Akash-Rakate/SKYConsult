import { useEffect } from "react";

const useDocTitle = (title) => {

    useEffect(() => {
        document.title = `${title} - SKYConsult`;
    }, [title]);

    return null;

};

export default useDocTitle;
