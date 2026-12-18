// import React, { useEffect, useState } from 'react';
// import api from '../api/axios';
// import {Link} from 'react-router';

import Biography from "../components/Biography";
import Department from "../components/Department";
import Hero from "../components/Hero";
import MessageForm from "../components/MessageForm";



export default function Home() {
 

  return (
    <>
    <Hero title={"Welcome to ZeeCare Medicare Institutt | Your Trusted Healthcare Provider"}
     imageurl={"/hero.png"}/>
    <Biography imageurl={"/about.png"}/>
    <Department/>
    <MessageForm/>
    

    </>
  )
}

