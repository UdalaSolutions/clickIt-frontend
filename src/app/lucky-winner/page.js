'use client';

import { useState } from 'react';
import { winners } from '../utils/utils';
import WinnerCard from '../component/WinnerCard';

const LuckyWinnersPage = () => {
	const [showAll, setShowAll] = useState(false);

	const visibleWinners = showAll ? winners : winners.slice(0, 12);

	return (
		<section className='bg-white py-14 px-3 flex items-center justify-center flex-col mt-18 sm:mt-20'>
			<div className='text-center'>
				<h2 className='font-bold text-3xl md:text-4xl'>Our lucky winners</h2>
			</div>

			<div className='mt-10 w-full max-w-7xl px-4'>
				<div className='flex flex-wrap justify-center gap-6 gap-y-10'>
					{visibleWinners.map((winner) => (
						<div
							key={winner.id}
							className='w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]'>
							<WinnerCard winner={winner} />
						</div>
					))}
				</div>

				{/* See All Button (Hidden after click) */}
				{!showAll && winners.length > 12 && (
					<div className='flex justify-center mt-10'>
						<button
							onClick={() => setShowAll(true)}
							className='bg-primary text-[#1A1A1A] font-bold rounded-[50px] shadow-[0px_4px_0px_0px_#0B132A]
                            flex items-center justify-center py-3.5 w-xs sm:w-sm mx-auto
                            hover:shadow-[0px_6px_0px_0px_white]
                            transition-all duration-300 delay-200
                            transform hover:scale-[1.0] active:scale-[0.97] cursor-pointer'>
							See all
						</button>
					</div>
				)}
			</div>
		</section>
	);
};

export default LuckyWinnersPage;
