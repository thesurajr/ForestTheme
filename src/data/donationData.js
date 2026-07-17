import bird from "../assets/bird.jpg";
import tiger from "../assets/tiger.jpg";
import elephant from "../assets/elephant.jpg";

const donationData = [
  {
    id: 1,
    image: bird,
    title: "Animal Feed and Food Bank",
    description:
      "Breno Green Energy's Commitment to Sustainable Nutrition and Community",
    donated: 50000,
    goal: 78000,
    progress: 65,
    active: false,
  },

  {
    id: 2,
    image: tiger,
    title: "Save The White Tigers",
    description:
      "Breno Green Energy's Initiative to Protect Endangered Wildlife",
    donated: 44000,
    goal: 98000,
    progress: 45,
    active: false,
  },

  {
    id: 3,
    image: elephant,
    title: "Save 40,000 Elephants",
    description:
      "Breno Green Energy's Mission to Protect Wildlife",
    donated: 34000,
    goal: 54000,
    progress: 63,
    active: true,
  },
];

export default donationData;