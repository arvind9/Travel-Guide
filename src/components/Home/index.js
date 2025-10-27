import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TourPlan from '../TourPlan'

import {
  BgContainer,
  Heading,
  LoaderContainer,
  PlanesContainer,
} from './styledComponents'

const apiStatus = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    apiResult: apiStatus.initial,
    travelPlanes: [],
  }

  componentDidMount() {
    this.getTravelPlanes()
  }

  getTravelPlanes = async () => {
    this.setState({apiResult: apiStatus.inProgress})

    const travelPlanesApiResult = await fetch(
      'https://apis.ccbp.in/tg/packages',
    )
    if (travelPlanesApiResult.ok === true) {
      const travelPlanes = await travelPlanesApiResult.json()
      const formatedTravelPlanes = travelPlanes.packages.map(eachPlane => ({
        name: eachPlane.name,
        id: eachPlane.id,
        description: eachPlane.description,
        imageUrl: eachPlane.image_url,
      }))
      this.setState({
        apiResult: apiStatus.success,
        travelPlanes: formatedTravelPlanes,
      })
    } else {
      this.setState({
        apiResult: apiStatus.failure,
      })
    }
  }

  loader = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
    </LoaderContainer>
  )

  renderPlanes = () => {
    const {travelPlanes} = this.state
    return (
      <PlanesContainer>
        {travelPlanes.map(eachPlane => (
          <TourPlan planeDetails={eachPlane} key={eachPlane.id} />
        ))}
      </PlanesContainer>
    )
  }

  renderApiResults = () => {
    const {apiResult} = this.state

    switch (apiResult) {
      case apiStatus.inProgress:
        return this.loader()
      case apiStatus.success:
        return this.renderPlanes()
      default:
        return null
    }
  }

  render() {
    return (
      <BgContainer>
        <Heading>Travel Guide</Heading>
        {this.renderApiResults()}
      </BgContainer>
    )
  }
}

export default Home
