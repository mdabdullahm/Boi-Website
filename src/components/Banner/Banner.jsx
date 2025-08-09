const Banner = () => {
    return (
        <div className="bg-base-100 flex items-center justify-center"> 
            <div className="hero bg-base-200 rounded-2xl p-8 lg:p-12">
                <div className="hero-content flex-col lg:flex-row w-full justify-between items-center gap-12">
                    
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl md:text-5xl font-bold font-serif text-base-content leading-tight">
                            Books to freshen up<br/>your bookshelf
                        </h1>
                        <button className="btn mt-8 bg-green-500 hover:bg-green-600 border-none text-white font-bold px-8 py-3 h-auto">
                            View The List
                        </button>
                    </div>

                    <img
                        src="https://i.ibb.co.com/HfGWrZmG/img141201-1336.gif" 
                        className="max-w-[200px] sm:max-w-xs rounded-lg"
                        alt="The Dating Playbook For Men book"
                    />
                </div>
            </div>
        </div>
    );
};

export default Banner;