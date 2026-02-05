import React, { useState } from 'react'
import foodRecipe from '../assets/foodRecipe.png'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import RecipeItems from '../components/RecipeItems'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import InputForm from '../components/InputForm'

export default function Home() {
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)

    const addRecipe = () => {
        let token = localStorage.getItem("token")
        if (token)
            navigate("/addRecipe")
        else {
            setIsOpen(true)
        }
    }

    return (
        <>
        <Navbar/>
            <section className='home'>
                <div className='left'>
                    <h1>Food Recipe</h1>
                    <h4>Discover easy, delicious, and beginner-friendly recipes on my food blog—your go-to destination for homemade cooking inspiration. From quick weekday meals and traditional Indian favorites to global cuisines, healthy dishes, snacks, and desserts, every recipe is simple, flavorful, and tested to perfection. With clear instructions, helpful tips, and beautiful visuals, I make cooking enjoyable for all skill levels. Explore fresh flavors, festive specials, meal-prep ideas, and creative twists that bring joy to your kitchen. Cook smarter, eat better, and enjoy every bite!</h4>
                    <button onClick={addRecipe}>Share your recipe</button>
                </div>
                <div className='right'>
                    <img src={foodRecipe} width="420px" height="380px"></img>
                </div>
            </section>
            <div className='bg'>
               {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#000b76" fillOpacity="1" d="M0,128L68.6,256L137.1,192L205.7,64L274.3,256L342.9,256L411.4,160L480,160L548.6,96L617.1,192L685.7,288L754.3,160L822.9,288L891.4,224L960,256L1028.6,32L1097.1,160L1165.7,0L1234.3,64L1302.9,128L1371.4,288L1440,192L1440,320L1371.4,320L1302.9,320L1234.3,320L1165.7,320L1097.1,320L1028.6,320L960,320L891.4,320L822.9,320L754.3,320L685.7,320L617.1,320L548.6,320L480,320L411.4,320L342.9,320L274.3,320L205.7,320L137.1,320L68.6,320L0,320Z"></path></svg> */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#372793ff" fillOpacity="1" d="M0,32L40,32C80,32,160,32,240,58.7C320,85,400,139,480,149.3C560,160,640,128,720,101.3C800,75,880,53,960,80C1040,107,1120,181,1200,213.3C1280,245,1360,235,1400,229.3L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path></svg>
            </div>
            {(isOpen) && <Modal onClose={() => setIsOpen(false)}><InputForm setIsOpen={() => setIsOpen(false)} /></Modal>}
            <div className='recipe'>
                <RecipeItems />
            </div>
            <Footer/>
        </>
    )
}