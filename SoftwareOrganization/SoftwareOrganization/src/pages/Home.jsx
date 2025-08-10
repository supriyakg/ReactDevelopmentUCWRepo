import React from 'react'
import DummyContent from '../components/DummyContent'
import CarouselComponent from "./../components/CarouselComponent"
import TagLineComponent from '../components/TagLineComponent'
import VisionMissionAimComponent from '../components/VisionMissionAimComponent'
import TeamMembersComponent from '../components/TeamMembersComponent'
import GrowthComponent from '../components/GrowthComponent'
const Home = () => {
  return (
    <div>
        <CarouselComponent/>
        <TagLineComponent />
        <VisionMissionAimComponent />
        <TeamMembersComponent />
        <GrowthComponent />
     
    </div>
  )
}

export default Home