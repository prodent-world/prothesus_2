import Image from "next/image";

const LoadingScreen = () => {

    return  <div className="grid">
      <div className="col-12 w-full h-full flex flex-column align-content-center align-items-center justify-content-center ">
        <Image src='/images/loading.gif' height={100} width={120} alt={""} style={{margin: 'auto'}}></Image>
      </div>
      </div>

}
export default LoadingScreen;