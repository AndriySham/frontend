'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ReactNode, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { useAuth } from '@/features/auth/hooks/useAuth';
import {
  bell,
  exit,
  location,
  orders,
  user,
  heart,
} from '@/features/profile/ui/ProfileForm/icon/ProfileIcon';
import MenuItem from '@/features/profile/ui/ProfileForm/MenuItem/MenuItem';
import OrderFormList from '@/features/profile/ui/ProfileForm/OrderFormList/OrderFormList';
import ProfileFormList from '@/features/profile/ui/ProfileForm/ProfileFormList/ProfileFormList';
import { useTranslation } from '@/i18n/useTranslation';
import { selectCurrentUser } from '@/store/slices/userSlice';

import AddressesList from '@/features/profile/ui/ProfileForm/AddressesList/AddressesList';
import MyBonuses from '@/features/profile/ui/ProfileForm/ProfileFormList/MyBonuses/MyBonuses';

type MenuId = 'profile' | 'favorites' | 'orders' | 'addresses' | 'notifications' | 'out';

const ProfileForm = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { logoutUser } = useAuth();
  const currentUser = useSelector(selectCurrentUser);

  const tabMenuContent: Record<string, ReactNode> = {
    profile: <ProfileFormList />,
    favorites: <div>Favorites</div>,
    orders: <OrderFormList />,
    addresses: <AddressesList />,
    bonuses: <MyBonuses />,
  };

  const requestedTab = searchParams.get('tab');

  const activeTab: MenuId =
    requestedTab === 'favorites' ||
    requestedTab === 'orders' ||
    requestedTab === 'addresses' ||
    requestedTab === 'notifications'
      ? requestedTab
      : 'profile';
  const activeMenuId = activeTab;

  const listMain = useMemo(
    () => [
      { id: 'profile' as MenuId, name: t.account.profile, icon: user },
      { id: 'favorites' as MenuId, name: t.account.wishlist, icon: heart },
      { id: 'orders' as MenuId, name: t.account.myOrders, icon: orders },
      { id: 'addresses' as MenuId, name: t.account.addresses, icon: location },
      { id: 'notifications' as MenuId, name: t.account.notifications, icon: bell },
      { id: 'out' as MenuId, name: t.account.logOut, icon: exit },
    ],
    [t],
  );

  function handleMenuClick(id: MenuId) {
    if (id === 'out') {
      router.replace('/');
      logoutUser();
      return;
    }

    router.push(id === 'profile' ? pathname : `${pathname}?tab=${id}`, {
      scroll: false,
    });
  }

  const firstName = currentUser?.first_name?.trim() ?? '';
  const lastName = currentUser?.last_name?.trim() ?? '';
  const displayName = [firstName, lastName].filter(Boolean).join(' ');

  return (
    <div className="mx-[3%]">
      <div className="flex items-center justify-start px-[39px] gap-[12px] h-[15vh] border-t border-b border-black/40">
        <div className="mr-[3%] w-[216px] text-[#4d4d4d]">
          <div>{t.account.hello}</div>
          {displayName && (
            <span className="block text-black text-[32px] font-bold truncate">{displayName}</span>
          )}
        </div>
        {listMain.map((value) => (
          <MenuItem
            key={value.id}
            icon={value.icon}
            name={value.name}
            isActive={activeMenuId === value.id}
            onClick={() => handleMenuClick(value.id)}
          />
        ))}
      </div>
      {tabMenuContent[activeTab]}
    </div>
  );
};

export default ProfileForm;
