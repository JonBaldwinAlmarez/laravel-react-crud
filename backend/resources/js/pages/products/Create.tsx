import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Products',
        href: '/products/create',
    },
];

export default function Index() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create new product" />
            <div className="w-8/12 p-4">
                <form>
                    <div className="gap-2">
                        <Label htmlFor="product name">Name</Label>
                        <Input id="product name" type="text" placeholder="Product Name"></Input>
                    </div>
                    <div className="gap-2">
                        <Label htmlFor="product price">Price</Label>
                        <Input id="product price" type="text" placeholder="Product Price"></Input>
                    </div>
                    <div className="gap-2">
                        <Label htmlFor="product description">Description</Label>
                        <Textarea placeholder='Product Description'/>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
