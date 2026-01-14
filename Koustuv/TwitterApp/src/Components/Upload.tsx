import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { postRoute } from "../utils/AppConstants";
import './upload.css'

const Upload = () => {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm();

    const handleError = (errors: any) => {
        console.log(errors);
    };

    const onPost = (e: any) => {
        const formData = new FormData();
        formData.append("file", e.image[0]);
        formData.append("captions", e.captions);
        formData.append("title", e.title);
        formData.append("postedBy", e.postedBy);
        formData.append("userId", localStorage.getItem('ID')!);
        console.log(e);
        console.log("Form data: ", formData);

        fetch("http://localhost:9090/post", {
            method: "POST",
            body: formData
        }).then((response: any) => {
            console.log(response);
            if (response.ok) {
                alert("You just Uploaded a tweet!");
            } else {
                alert("Attempt to tweet failed!");
            }
            navigate("/dashboard");
        }).catch(error => {
            console.error('Error uploading file:', error);
        });
    };

    // useEffect(() => {
    //     if (localStorage.getItem('userId') == null) {
    //         navigate('../login');
    //     }
    // }, []);

    return (
        <div className="flex justify-center items-center h-screen mt-12" style={{ backgroundColor: "#aacbe0" }}>
            <div className="form-container lg:p-36 md:p-52 sm:20 p-8 w-full lg:w-1/2">
                <h1 className="form-title">Make a Photo-Shoot!</h1>
                <form onSubmit={handleSubmit(onPost, handleError)}>
                    <div className="form-group mb-4">
                        <label className="form-label">Captions</label>
                        <input
                            {...register("captions", {
                                required: "This is required",
                                maxLength: {
                                    value: 255,
                                    message: "Maximum length is 255"
                                }
                            })}
                            type="text"
                            className="form-input"
                            autoComplete="off"
                        />
                    </div>
                    <div className="form-group mb-4">
                        <label className="form-label">Title</label>
                        <input
                            {...register("title", {
                                required: "This is required",
                                maxLength: {
                                    value: 255,
                                    message: "Maximum length is 255"
                                }
                            })}
                            type="text"
                            className="form-input"
                            autoComplete="off"
                        />
                    </div>
                    <div className="form-group mb-4">
                        <label className="form-label">Posted By</label>
                        <input
                            {...register("postedBy", {
                                required: "This is required",
                                maxLength: {
                                    value: 255,
                                    message: "Maximum length is 255"
                                }
                            })}
                            type="text"
                            className="form-input"
                            autoComplete="off"
                        />
                    </div>
                    <div className="form-group mb-4">
                        <label className="form-label">Upload an image</label>
                        <input
                            {...register("image")}
                            type="file"
                            className="form-input"
                            autoComplete="off"
                        />
                    </div>
                    <button type="submit" className="form-button">
                        Post
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Upload;
