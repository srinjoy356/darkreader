import type {Child} from 'malevic';
import {m} from 'malevic';

interface ToggleProps {
    checked: boolean;
    class?: string;
    labelOn: Child;
    labelOff: Child;
    onChange: (checked: boolean) => void;
}

export default function Toggle(props: ToggleProps) {
    const {checked, onChange} = props;

    const cls = [
        'toggle',
        checked ? 'toggle--checked' : null,
        props.class,
    ];

    const clsOn = {
        'toggle__btn': true,
        'toggle__on': true,
        'toggle__btn--active': checked,
    };

    const clsOff = {
        'toggle__btn': true,
        'toggle__off': true,
        'toggle__btn--active': !checked,
    };

    return (
        <span class={cls}>
            <span
                class={clsOn}
                role="button"
                aria-checked={checked}
                tabIndex={0}
                onClick={onChange ? () => !checked && onChange(true) : undefined}
                onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                        onChange ? !checked && onChange(true) : undefined;
                    }
                }}
            >
                {props.labelOn}
            </span>
            <span
                class={clsOff}
                role="button"
                aria-checked={!checked}
                tabIndex={0}
                onClick={onChange ? () => checked && onChange(false) : undefined}
                onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                        onChange ? checked && onChange(false) : undefined;
                    }
                }}
            >
                {props.labelOff}
            </span>
        </span>
    );
}
