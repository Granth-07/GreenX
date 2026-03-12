// frontend/src/components/shared/NumberInput.jsx
import { clsx } from 'clsx';
import Input from './Input.jsx';

export default function NumberInput({ value, onChange, min, max, step = 1, className = '', ...props }) {
    const handleChange = (e) => {
        let val = e.target.value === '' ? '' : Number(e.target.value);
        if (val !== '' && !isNaN(val)) onChange(val);
        else if (e.target.value === '') onChange('');
    };

    return (
        <Input
            type="number"
            value={value ?? ''}
            onChange={handleChange}
            min={min}
            max={max}
            step={step}
            className={clsx('font-mono', className)}
            {...props}
        />
    );
}
