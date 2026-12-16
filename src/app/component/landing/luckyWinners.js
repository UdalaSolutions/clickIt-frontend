import { winners } from '../../utils/utils';
import WinnerCard from '../WinnerCard';
import Link from 'next/link';

const LuckyWinners = () => {
	return (
		<section className='bg-white py-14 flex items-center justify-center flex-col px-3.5 md:px-2'>
			<div className='text-center'>
				<h2 className='font-bold text-2xl sm:text-3xl md:text-4xl'>
					Our lucky winners
				</h2>
				<p className='text-sm sm:text-base max-w-3xl mx-auto mt-4 text-gray-600'>
					Don&apos;t just take our words - hear from our winners
				</p>
			</div>

			<div className='mt-10 w-full max-w-7xl px-4'>
				<div className='flex flex-wrap justify-center gap-6'>
					{winners.slice(0, 3).map((winner) => (
						<div
							key={winner.id}
							className='w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]'>
							<WinnerCard winner={winner} />
						</div>
					))}
				</div>

				{/* See All Button */}
				<div className='flex justify-center mt-8 smd:mt-10'>
					<Link
						href='/lucky-winner'
						className='bg-primary text-[#1A1A1A] font-bold rounded-[50px] shadow-[0px_4px_0px_0px_#0B132A] 
    flex items-center justify-center py-3.5 w-xs sm:w-sm mx-auto
    hover:shadow-[0px_6px_0px_0px_white]
    transition-all duration-300 delay-200
    transform hover:scale-[1.0] active:scale-[0.97]'>
						See all
					</Link>
				</div>
			</div>
		</section>
	);
};

export default LuckyWinners;
