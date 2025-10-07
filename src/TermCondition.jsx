import React from "react";
import "./TermCondition";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./TermCondition.css";
function TermCondition() {

    return(
        <>
        <Navbar/>

        <div className="Term-Condition">
            <h1>Terms and Conditions</h1>
            <h5>Last updated: [29 July 2025]</h5>

            <p>By using The Public Note, you agree to the terms mentioned below. These are simple and meant to ensure a safe, respectful, and reliable experience for everyone.</p>

            <h2>1. Usage</h2>
            <ul>
                <li>This platform is meant for creating and saving short notes — ideas, reminders, thoughts, etc.</li>
                <li>You can also generate shareable links for your notes.</li>
                <li>You agree not to use this platform for any illegal, abusive, or harmful activity.</li>
            </ul>


            <h2>2. Content Responsibility</h2>
            <p>Whatever you write and save is your responsibility.</p>
            <p>We do not monitor or moderate user content, so please be respectful and avoid posting anything offensive, illegal, or hateful.</p>

            <h2>3. No Account, No Guarantee</h2>
            <ul>
                <li>Since there's no login, we can’t recover your note if the link is lost.</li>
                <li>We try to keep your notes safe and available, but we don’t guarantee 100% uptime or permanent storage.</li>
            </ul>

            <h2>4. Generated Links</h2>
            <ul>
                <li>Notes you save and share using a link are publicly viewable by anyone with that link.</li>
                <li>Do not include sensitive or private information in public/shared notes.</li>
            </ul>


            <h2>5. Modifications</h2>
            <ul>
                <li>We reserve the right to change or stop any feature or the entire app without prior notice.</li>
                <li>Terms & Policy may be updated from time to time — continued use means you accept the updates.</li>
            </ul>

            <h2>6. Limitation of Liability</h2>
            <p>We are not liable for any loss of data, misuse of shared content, or damages from the use of this site.</p>
        </div>

        <Footer/>
        </>
    )
}

export default TermCondition;