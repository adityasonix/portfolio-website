import { Link } from "react-router";

const BackToHome = () => {
    return(
        <h4 className='flex justify-center mx-auto tracking-[-1%]'>
            <Link to="/">
                <img className="max-w-8 sm:max-w-12" src="/home.svg" alt="Go to Home" />
            </Link>
        </h4>
    )
}

export default BackToHome;