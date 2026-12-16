'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

const WinnerCard = ({ winner }) => {
	const [isOpen, setIsOpen] = useState(false);
	const { videoId } = winner;

	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
		document.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			document.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [isOpen]);

	return (
		<>
			<button
				type='button'
				onClick={() => setIsOpen(true)}
				aria-label={`Play winner video: ${winner.phone}`}
				className='w-full text-left bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 cursor-pointer group'>
				{/* Thumbnail */}
				<div className='relative aspect-video bg-gray-200 overflow-hidden'>
					<Image
						src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
						alt='Winner video thumbnail'
						fill
						unoptimized
						className='object-cover transition-transform duration-300 ease-in-out group-hover:scale-110'
					/>

					{/* Play icon */}
					<span className='absolute inset-0 m-auto w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ease-in-out group-hover:scale-110'>
						<Icon
							icon='carbon:play'
							className='w-7 h-7 text-gray-700 ml-1'
						/>
					</span>
				</div>

				{/* Winner Info */}
				<div className='p-5 bg-[#F2F2F2]'>
					<div className='flex justify-between items-start'>
						<span className='text-sm sm:text-base font-bold text-foreground'>
							{winner.phone}
						</span>
						{winner.date && (
							<span className='text-[#3D3D3D] text-sm sm:text-base'>
								{winner.date}
							</span>
						)}
					</div>
					{winner.amount && (
						<div className='mt-3 text-base sm:text-[20px] font-bold text-foreground'>
							{winner.amount}
						</div>
					)}
				</div>
			</button>

			{/* Video modal (Shorts are vertical, so the player is 9:16) */}
			{isOpen && (
				<div
					onClick={() => setIsOpen(false)}
					className='fixed inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-6 z-50 p-4'>
					<div
						onClick={(e) => e.stopPropagation()}
						className='animate-modalFadeScale relative aspect-[9/16] h-[75vh] max-w-full rounded-2xl overflow-hidden bg-black shadow-2xl'>
						<iframe
							src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
							title='Winner video'
							allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
							allowFullScreen
							className='absolute inset-0 w-full h-full'
						/>
					</div>
					<button
						type='button'
						onClick={() => setIsOpen(false)}
						aria-label='Close video'
						className='bg-[#2d2d2d]/30 h-12 w-12 rounded-full flex items-center justify-center cursor-pointer text-white hover:bg-[#3d3d3d] transition-colors border-[#F5F5F5]/80 border'>
						<Icon
							icon='material-symbols:close-rounded'
							className='h-7 w-7'
						/>
					</button>
				</div>
			)}
		</>
	);
};

export default WinnerCard;
