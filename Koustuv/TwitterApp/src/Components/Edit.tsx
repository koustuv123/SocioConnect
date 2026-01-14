import { useEffect } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { postRoute } from "../utils/AppConstants";

const Edit = () => {


    const navigate = useNavigate()

    const { register,
        handleSubmit,
        formState: { errors } } = useForm()

    const handleError = (errors: any) => { console.log(errors) }
    const post = localStorage.getItem('post')
    var postId:number;
    var postObj:any;
    if(post){
        postObj = JSON.parse(post)
        postId= postObj.id;
    }
    
    
    const onPost = (e:any) => {
        const formData = new FormData()
        formData.append("file", e.image[0]);
        formData.append("captions", e.captions);
        formData.append("title", e.title);
        formData.append("postedBy", e.postedBy);
        formData.append("userId", localStorage.getItem('ID')!);
        console.log(e)
        
        
        // if (post) {
        //     const postObj = JSON.parse(post)
        //     postId= postObj.id;
        // }
        fetch("http://localhost:9090/edit/"+postId,{
                method: "POST",
                body: formData,
                headers: {
                    'Access-Control-Allow-Origin': "*",
                    'Access-Control-Allow-Methods': "*",
                    'Access-Control-Allow-Headers': "*"
                }
        }).then((response:any) => {
            if(response.ok){
                // alert("You just made a tweet!")
                localStorage.removeItem('post')
            } else {
                alert("Attempt to tweet failed!")
            }
            navigate("/dashboard")
        });

    }

    // useEffect(() => {
    //     if (localStorage.getItem('userId') == null) {
    //         navigate('../login')
    //     }
    // }, [])

    return (
        
            <div className=" flex justify-center items-center h-screen" style={{backgroundColor:"#aacbe0"}}>
                <div className="lg:p-36 md:p-52 sm:20 p-8 w-full lg:w-1/2">
                    <h1 className="text-2xl font-bold font-sans mb-4 text-slate-50">Make a Post!</h1>
                    <form onSubmit={handleSubmit(onPost, handleError)}>
                        <div className="mb-4">
                            <label className="block text-gray-600">
                                Captions
                            </label>
                            <input
                                {...register("captions", {
                                    required: "This is required",
                                    maxLength: {
                                        value: 255,
                                        message: "Maximum length is 255"
                                    },
                                    value: postObj.captions
                                })}
                                type="text"
                                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-600">
                                Title
                            </label>
                            <input
                                {...register("title", {
                                    required: "This is required",
                                    maxLength: {
                                        value: 255,
                                        message: "Maximum length is 255"
                                    },
                                    value: postObj.title
                                })}
                                type="text"
                                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-600">
                                Posted By
                            </label>
                            <input
                                {...register("postedBy", {
                                    required: "This is required",
                                    maxLength: {
                                        value: 255,
                                        message: "Maximum length is 255"
                                    },
                                    value: postObj.postedBy
                                })}
                                type="text"
                                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-4">
                            <label  className="block text-gray-600">
                                Upload an image
                            </label>
                            <input
                                {...register("image", {
                                    value: postObj.image
                                    })}
                                type="file"
                                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                                autoComplete="off"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full"
                        >
                            Post
                        </button>
                    </form>
                </div>
            </div>
        
    )
}

export default Edit