import { useTranslation } from 'react-i18next';
import { useAvatarUrl } from '@shared/hooks/useAvatarUrl';
import { Avatar } from '@shared/components/Avatar';
import { CalendarIcon } from '@/shared/components/ui/Icons';

import type { Friendship } from '@friends/types/friends.types';

export function UserProfile({ user }: { user: Friendship }) {
    const { t } = useTranslation('friends');
    const { url, onError } = useAvatarUrl(user.friend.avatar, user.friend._id);

    return (
        <div className='mt-2 flex w-full gap-3.5 text-primary'>
            <Avatar
                url={url}
                externalError={onError}
                alt={`${user.friend.name.split(' ')[0]}'s avatar`}
                name={user.friend.name}
                userUrlStatus={user.friend.avatar}
                className='h-33.5 w-33.5'
                defaultClassName='text-6xl flex items-center justify-center *:-mt-2'
            />
            <div className='flex min-w-0 flex-col gap-1 pt-3'>
                <h2 className='text-lg font-semibold wrap-break-word'>{user.friend.name}</h2>
                <p className='text-sm wrap-break-word text-secondary'>@{user.friend.username}</p>
                <span className='flex w-fit items-center gap-0.5 border-b border-b-transparent pt-1 pb-px text-[13px] text-secondary transition-colors duration-250 hover:border-secondary/80'>
                    <CalendarIcon size={17} />
                    <span>
                        {t('friendsList.item.friendsSince', { date: new Date(user.createdAt).toLocaleDateString() })}
                    </span>
                </span>
            </div>
        </div>
    );
}
