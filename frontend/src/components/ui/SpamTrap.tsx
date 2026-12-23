interface SpamTrapProps {
	value: string;
	onChange: (value: string) => void;
}

/**
 * A field that people never see or reach by keyboard. Robots that fill every input fill it too,
 * and the API then discards the request.
 */
export default function SpamTrap({ value, onChange }: SpamTrapProps) {
	return (
		<div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
			<input
				type="text"
				name="extraReference"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				tabIndex={-1}
				autoComplete="off"
			/>
		</div>
	);
}
