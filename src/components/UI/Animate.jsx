import AnimatedContent from "../ReactBits/AnimatedContent/AnimatedContent";

const Animate = ({
  children,
  delay = 0.1,
  direction = "horizontal",
  reverse = true,
}) => {
  return (
    <AnimatedContent
      distance={140}
      direction={direction}
      reverse={reverse}
      duration={1.5}
      ease="power3.out"
      scale={0.9}
      threshold={0.1}
      delay={delay}
    >
      {children}
    </AnimatedContent>
  );
};

export default Animate;
