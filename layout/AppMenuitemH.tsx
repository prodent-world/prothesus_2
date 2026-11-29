'use client';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Ripple } from 'primereact/ripple';
import { classNames } from 'primereact/utils';
import React, { useEffect, useContext } from 'react';
import { CSSTransition } from 'react-transition-group';
import { MenuContext } from './context/menucontext';
import { AppMenuItemProps } from '@/types';
import { usePathname, useSearchParams } from 'next/navigation';
import ThemesIcon from '../public/images/svg/themes.svg'
import { Badge } from "primereact/badge";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Can } from "@/app/Can";

const AppMenuitemH = (props: AppMenuItemProps) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { activeMenu, setActiveMenu } = useContext(MenuContext);
    const item = props.item;
    const key = props.parentKey ? props.parentKey + '-' + props.index : String(props.index);
    const isActiveRoute = item!.to && pathname === item!.to;
    const active = activeMenu === key || activeMenu?.startsWith(key + '-') || false;
    const onRouteChange = (url: string) => {
        if (item!.to && item!.to === url) {
            setActiveMenu(key);
        }
    };

    useEffect(() => {
        onRouteChange(pathname);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname, searchParams]);

    const itemClick = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        //avoid processing disabled items
        if (item!.disabled) {
            event.preventDefault();
            return;
        }

        //execute command
        if (item!.command) {
            item!.command({ originalEvent: event, item: item });
        }

        // toggle active state
        if (item!.items) setActiveMenu(active ? (props.parentKey as string) : key);
        else setActiveMenu(key);
    };

    const subMenu = item!.items && item!.visible !== false && (
        <CSSTransition timeout={{ enter: 1000, exit: 450 }} classNames="layout-submenuH" in={props.root ? true : active} key={`css_${item!.label}`}>
            <ul className="inline-block">
                {item!.items.map((child, i) => {
                    return <AppMenuitemH item={child} index={i} className={child.badgeClass} parentKey={key} key={child.label+i+2} />;
                })}
            </ul>
        </CSSTransition>
    );

    return (
        <Can I="read" a={item!.label}>
            <li  className={classNames({ 'inline-block px-2':true,'layout-root-menuitem': props.root, 'active-menuitem': active })}>
                {props.root && item!.visible !== false && <div className="layout-menuitem-root-text">{item!.label}</div>}
                {!props.root &&(!item!.to || item!.items) && item!.visible !== false ? (
                    <a href={item!.url} onClick={(e) => itemClick(e)} className={classNames(item!.class, 'p-ripple')} target={item!.target} tabIndex={0}>
                        {item?.iconFA ?<FontAwesomeIcon icon={item?.iconFA} className="fa-fw layout-menuitem-icon" />: <i className={classNames('layout-menuitem-icon', item!.icon)}></i>}
                        <span className="layout-menuitem-text">{item!.label}</span>
                        {item!.items && <i className="pi pi-fw pi-angle-right layout-submenu-toggler"></i>}
                        <Ripple />
                    </a>
                ) : null}

                {item!.to && !item!.items && item!.visible !== false ? (
                    <Link href={item!.to} replace={item!.replaceUrl} target={item!.target} onClick={(e) => itemClick(e)} className={classNames(item!.class, 'p-ripple', { 'active-route': isActiveRoute })} tabIndex={0}>
                        {item!.iconFA ? <FontAwesomeIcon icon={item?.iconFA} className="fa-fw layout-menuitem-icon" /> : <i className={classNames('layout-menuitem-icon', item!.icon)}></i>}
                        <span className="layout-menuitem-text">{item!.label}</span>
                        {item!.items && <i className="pi pi-fw pi-angle-right layout-submenu-toggler"></i>}
                        {item!.badge && <Badge className={classNames('layout-menuitem-badge')} value={item?.badge}></Badge>}
                        <Ripple />
                    </Link>
                ) : null}

                {subMenu}
            </li>
        </Can>
    );
};

export default AppMenuitemH;
