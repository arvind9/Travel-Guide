import {
  PlaneItem,
  PlaneImage,
  PlaneName,
  PlaneDesc,
  PlaneDetails,
} from './styledComponents'

const TourPlan = props => {
  const {planeDetails} = props
  const {imageUrl, name, description} = planeDetails

  return (
    <PlaneItem>
      <PlaneImage src={imageUrl} alt={name} />
      <PlaneDetails>
        <PlaneName>{name}</PlaneName>
        <PlaneDesc>{description}</PlaneDesc>
      </PlaneDetails>
    </PlaneItem>
  )
}

export default TourPlan
