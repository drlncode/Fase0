import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useAvatarUrl } from '@shared/hooks/useAvatarUrl';
import { useCreateChat } from '@chats/hooks/useCreateChat';
import { useModal } from '@/shared/hooks/useModal';
import { Avatar } from '@/shared/components/Avatar';
import { SpinLoader } from '@shared/components/ui/SpinLoader';
import { SubmitButton } from '@shared/components/ui/SubmitButton';

import type { Friendship } from '@friends/types/friends.types';

interface NewChatModalProps {
    friendship: Friendship;
}

export function NewChatModal({ friendship }: NewChatModalProps) {
    const { t } = useTranslation('friends');
    const { t: tCommon } = useTranslation();
    const navigate = useNavigate();
    const { close } = useModal();
    const { status: createStatus, create } = useCreateChat();
    const { url, onError } = useAvatarUrl(friendship.friend.avatar, friendship.friend._id);
    const [message, setMessage] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const isSending = createStatus.status === 'loading';
    const isEmpty = message.trim() === '';

    useEffect(() => {
        const timer = setTimeout(() => {
            textareaRef.current?.focus();
        }, 50);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (createStatus.status !== 'success') return;

        close();
        navigate(`/app/chat/${createStatus.data._id}`);
    }, [createStatus, close, navigate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEmpty || isSending) return;

        create(friendship.friend._id, message.trim());
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (isEmpty || isSending) return;

            create(friendship.friend._id, message.trim());
        }
    };

    return (
        <div className='flex flex-col gap-4'>
            <div className='flex min-w-0 items-center gap-3'>
                <Avatar
                    url={url}
                    externalError={onError}
                    alt={`${friendship.friend.name.split(' ')[0]}'s avatar`}
                    name={friendship.friend.name}
                    userUrlStatus={friendship.friend.avatar}
                    className='h-12 w-12'
                    defaultClassName='text-xl'
                />
                <div className='min-w-0 flex-1'>
                    <h3 className='truncate text-[15px] leading-tight font-semibold text-primary'>
                        {friendship.friend.name}
                    </h3>
                    <p className='truncate text-xs text-secondary'>
                        @{friendship.friend.username}
                    </p>
                </div>
            </div>

            <div className='h-px bg-default' />

            <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
                <textarea
                    ref={textareaRef}
                    value={message}
                    rows={3}
                    placeholder={t('newChatPopover.placeholder')}
                    aria-label={t('newChatPopover.ariaLabel')}
                    autoComplete='off'
                    disabled={isSending}
                    onChange={(e) => setMessage(e.currentTarget.value)}
                    onKeyDown={handleKeyDown}
                    className='field-sizing-content max-h-48 min-h-24 w-full resize-none overflow-y-auto rounded-md border border-default bg-overlay px-3 py-2 text-sm text-secondary transition-[border-color] duration-150 placeholder:text-muted focus:border-primary/60 focus:outline-none disabled:opacity-50'
                />

                {createStatus.status === 'error' && (
                    <p role='alert' className='text-xs text-danger'>
                        {createStatus.message}
                    </p>
                )}

                <div className='flex justify-end'>
                    <SubmitButton
                        disabled={isEmpty || isSending}
                        className='w-fit px-4 py-2 text-sm font-medium'
                    >
                        {isSending && <SpinLoader size={16} />}
                        {tCommon('actions.send')}
                    </SubmitButton>
                </div>
            </form>
        </div>
    );
}
