import { motion, useScroll, useTransform } from "framer-motion";

const Scroll = () => {
  const { scrollYProgress } = useScroll();

  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="h-[200vh] p-[20px] ">
      <motion.div
        className="fixed top-0 left-0 h-[5px] bg-red-500"
        style={{
          width: lineWidth,
          transition: "width 0.1s ease",
        }}
      />

      <div className="mt-[50px]">
        {[...Array(100)].map((_, i) => (
          <p key={i} className="mt-[20px]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minus
            reprehenderit repellat totam! Hic, cum. Accusantium sed vitae
            itaque! Eos modi distinctio iusto ipsum ab suscipit repellendus
            eligendi expedita recusandae mollitia quam accusamus explicabo
            repudiandae culpa minima aperiam ipsa, temporibus voluptatum facere
            magnam at aliquid? Iste repellendus harum eos. Accusantium,
            expedita.
          </p>
        ))}
      </div>
    </div>
  );
};

export default Scroll;
