import TertiaryBtn from "../../components/ui/Buttons/TertiaryBtn";
import MainInput from "../../components/ui/Inputs/MainInput";
import { styles } from "../../utils/tailwindStyle";

const CreateAccount = () => {
  return (
    <div>
      <div className="container flex flex-row gap-40 items-center max-[1380px]:gap-0 max-[1380px]:justify-between max-[1024px]:gap-10 max-[834px]:flex-col">
        <div className="accountImg">
          <img
            src="/assets/createAccountImg.png"
            className="w-[600px]
             h-[650px] max-[1250px]:w-[540px] max-[1024px]:w-[450px] max-[1024px]:h-[600px]
              max-[980px]:w-[400px] max-[980px]:h-[500px]
              max-[834px]:w-[500px] max-[834px]:h-[450px] max-[550px]:w-[350px]
              max-[550px]:h-[400px] max-[380px]:w-[250px] max-[380px]:h-[300px]"
            alt="accountImg"
            loading="lazy"
          />
        </div>
        <div className="accountRightTexts max-[834px]:flex max-[834px]:flex-col max-[834px]:text-center max-[834px]:items-center max-[834px]:justify-center">
          <h1 className="text-[51px] font-[600] capitalize max-[1024px]:text-[46px] max-[980px]:text-[38px]">
            Create account
          </h1>
          <p
            className={`${styles.textP} w-[460px] mt-3 mb-12 max-[1380px]:w-[380px] max-[980px]:w-full`}
          >
            Welcome! enter your details and start creating, collecting and
            selling NFTs.
          </p>
          <div className="flex flex-col gap-3 items-start justify-center mb-[30px]">
            <MainInput type={"text"} placeholder={"Username"} />
            <MainInput type={"email"} placeholder={"Email Address"} />
            <MainInput type={"password"} placeholder={"Password"} />
            <MainInput type={"password"} placeholder={"Confirm Password"} />
          </div>
          <TertiaryBtn
            title={"Create account"}
            height={46}
            padding={"0 55px"}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
