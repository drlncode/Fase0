import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useAvatarUrl } from '@shared/hooks/useAvatarUrl';
import { useDeleteFriend } from '@friends/hooks/useDeleteFriend';
import { useModal } from '@/shared/hooks/useModal';
import { CollapseableSectionItem } from '@friends/components/CollapseableSectionItem';
import { Avatar } from '@/shared/components/Avatar';
import { Dropdown, DropdownItem, DropdownDivider } from '@shared/components/Dropdown';
import { NewChatModal } from '@friends/components/FriendsList/NewChatModal';
import { UserProfile } from '@friends/components/FriendsList/UserProfile';
import { NameUsernameItem } from '@/features/friends/components/NameUsernameItem';
import { MessageShareIcon, MessagePlusIcon, DotsVerticalIcon, UserIcon, TrashIcon } from '@/shared/components/ui/Icons';
import { FriendsActionButton } from '@friends/components/FriendsActionButton';

import type { Friendship } from '@friends/types/friends.types';

interface FriendItemProps {
    friendship: Friendship;
}

export function FriendItem({ friendship }: FriendItemProps) {
    const { t } = useTranslation('friends');
    const navigate = useNavigate();
    const { url, onError } = useAvatarUrl(friendship.friend.avatar, friendship.friend._id);
    const { status: deleteFriendStatus, remove } = useDeleteFriend();
    const { openConfirm, openInfo } = useModal();

    const handleOpenChat = () => {
        if (friendship.activeChatId) {
            navigate(`/app/chat/${friendship.activeChatId}`);
        }
    };

    const handleOpenNewChat = () => {
        openInfo({
            title: t('friendsList.item.writeMessage'),
            content: <NewChatModal friendship={friendship} />
        });
    };

    const handleSeeProfile = () => {
        openInfo({
            title: t('friendsList.item.profileTitle', { username: friendship.friend.username }),
            content: <UserProfile user={friendship} />
        });
    }

    const handleDeleteFriend = () => {
        openConfirm({
            title: t('friendsList.item.deleteConfirmTitle'),
            message: t('friendsList.item.deleteConfirmMessage', { username: friendship.friend.username }),
            onConfirm: () => remove(friendship._id),
            danger: true,
            awaitedAction: true
        });
    };

    return (
        <CollapseableSectionItem>
            <div className='flex min-w-0 flex-1 items-center gap-2'>
                <div className='flex items-center'>
                    <Avatar
                        url={url}
                        externalError={onError}
                        alt={`${friendship.friend.name.split(' ')[0]}'s avatar`}
                        name={friendship.friend.name}
                        userUrlStatus={friendship.friend.avatar}
                        className='h-10.5 w-10.5'
                    />
                </div>
                <NameUsernameItem
                    name={friendship.friend.name}
                    username={friendship.friend.username}
                />
            </div>

            <div className='flex shrink-0 items-center justify-center gap-1.75'>
                {friendship.activeChatId ? (
                    <FriendsActionButton
                        className='w-fit px-2.5'
                        onClick={handleOpenChat}
                    >
                        <MessageShareIcon size={16} />
                        {t('friendsList.item.open')}
                    </FriendsActionButton>
                ) : (
                    <FriendsActionButton
                        className='w-fit px-2.5'
                        onClick={handleOpenNewChat}
                    >
                        <MessagePlusIcon size={16} />
                        {t('friendsList.item.start')}
                    </FriendsActionButton>
                )}
                <Dropdown
                    trigger={
                        <span className='flex items-center justify-center rounded-full p-1 hover:cursor-pointer hover:bg-subtle'>
                            <DotsVerticalIcon size={16} />
                        </span>
                    }
                    placement='bottom-end'
                    triggerClassName='w-fit'
                >
                    <DropdownItem
                        label={t('friendsList.item.seeProfile')}
                        icon={<UserIcon size={16} />}
                        onClick={handleSeeProfile}
                    />
                    <DropdownDivider />
                    <DropdownItem
                        label={t('friendsList.item.deleteFriend')}
                        icon={<TrashIcon size={16} />}
                        danger
                        onClick={handleDeleteFriend}
                        disabled={deleteFriendStatus.status === 'loading'}
                    />
                </Dropdown>
            </div>
        </CollapseableSectionItem>
    );
}
