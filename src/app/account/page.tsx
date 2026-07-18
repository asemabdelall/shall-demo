'use client'

import { useState } from 'react'
import { User, Package, Heart, MapPin, Settings, LogOut, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { EmptyState } from '@/components/shared/EmptyState'
import { cn } from '@/lib/utils'

type AccountTab = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'settings'

const tabs: { key: AccountTab; label: string; icon: React.ElementType }[] = [
  { key: 'profile', label: 'الملف الشخصي', icon: User },
  { key: 'orders', label: 'الطلبات', icon: Package },
  { key: 'wishlist', label: 'المفضلة', icon: Heart },
  { key: 'addresses', label: 'العناوين', icon: MapPin },
  { key: 'settings', label: 'الإعدادات', icon: Settings },
]

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<AccountTab>('profile')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const ActiveIcon = tabs.find((t) => t.key === activeTab)?.icon ?? User

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb items={[{ label: 'الرئيسية', href: '/' }, { label: 'حسابي' }]} />
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-light mb-8">حسابي</h1>
      </div>

      <div className="container">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="hidden md:block space-y-1">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 text-sm rounded-xl transition-colors text-right',
                  activeTab === key
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-secondary text-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
            <Separator className="my-4" />
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm rounded-xl text-muted-foreground hover:bg-secondary transition-colors">
              <LogOut className="w-4 h-4" />
              تسجيل خروج
            </button>
          </div>

          <div className="md:hidden flex gap-2 overflow-x-auto pb-4">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 text-sm rounded-xl whitespace-nowrap transition-colors',
                  activeTab === key
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          <div className="md:col-span-3">
            <div className="flex items-center gap-3 mb-6">
              <ActiveIcon className="w-5 h-5" />
              <h2 className="text-lg font-medium">{tabs.find((t) => t.key === activeTab)?.label}</h2>
            </div>

            {activeTab === 'profile' && (
              <div className="space-y-6 max-w-lg">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">نورة العبدالله</p>
                    <p className="text-sm text-muted-foreground">nora@email.com</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">الاسم الأول</label>
                    <Input defaultValue="نورة" className="rounded-xl" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">الاسم الأخير</label>
                    <Input defaultValue="العبدالله" className="rounded-xl" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">البريد الإلكتروني</label>
                  <Input defaultValue="nora@email.com" className="rounded-xl" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">رقم الجوال</label>
                  <Input defaultValue="+965 9999 9999" className="rounded-xl" />
                </div>
                <Button className="rounded-xl bg-primary hover:bg-primary/90">حفظ التغييرات</Button>
              </div>
            )}

            {activeTab === 'orders' && <EmptyState type="orders" />}

            {activeTab === 'wishlist' && <EmptyState type="wishlist" />}

            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">افتراضي</span>
                      <h3 className="font-medium mt-2">المنزل</h3>
                    </div>
                    <button className="text-xs text-muted-foreground hover:text-foreground">تعديل</button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    نورة العبدالله
                    <br />
                    +965 9999 9999
                    <br />
                    شارع الخليج العربي، بناية ١٢٣
                    <br />
                    السالمية، مدينة الكويت
                  </p>
                </div>
                <Button variant="outline" className="rounded-xl">
                  إضافة عنوان جديد
                </Button>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6 max-w-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">الإشعارات</p>
                    <p className="text-sm text-muted-foreground">تلقي إشعارات العروض والطلبات</p>
                  </div>
                  <input type="checkbox" defaultChecked className="accent-primary w-5 h-5" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">النشرة البريدية</p>
                    <p className="text-sm text-muted-foreground">استلام العروض الحصرية عبر البريد</p>
                  </div>
                  <input type="checkbox" defaultChecked className="accent-primary w-5 h-5" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">اللغة</p>
                    <p className="text-sm text-muted-foreground">العربية</p>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
