import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { dashboard, product, productCreate, productEdit, productStore, productUpdate } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { time } from 'console';
import { AlertCircleIcon } from 'lucide-react';
import { useState } from 'react';

interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
}

interface Props {
    product: Product
}

export default function Edit({ product }: Props) {
    console.log(product);

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Edit Product',
            href: productEdit(product.id).url,
        },
    ];
    const { data, setData, put, processing, errors } = useForm({
        name: product.name || '',
        price: product.price || 0,
        description: product.description || ''
    })

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault()
        console.log(data);
        put(productUpdate({ product: product.id }).url)

    }

    console.log(errors);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="w-8/12 p-4 ">
                <form className='space-y-4' onSubmit={handleUpdate}>
                    {/* display Error */}

                    {Object.keys(errors).length > 0 && (
                        <Alert variant={'destructive'}>
                            <AlertCircleIcon />
                            <AlertTitle>Error!</AlertTitle>
                            <AlertDescription>
                                <ul>
                                    {Object.entries(errors).map(([key, message]) => (
                                        <li key={key}>{message as string}</li>
                                    ))}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}
                    <div className="">
                        <Label htmlFor='Product name' >Name</Label>
                        <Input
                            placeholder='Product Name'
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                    </div>
                    <div className="">
                        <Label htmlFor='Product Price'>Price</Label>
                        <Input
                            placeholder='Product Name'
                            type='number'
                            min={1}
                            value={data.price}
                            onChange={(e) => setData('price', Number(e.target.value))}
                        />
                    </div>
                    <div className="">
                        <Label htmlFor='Product description'>Description</Label>
                        <Textarea
                            placeholder='Description'
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                    </div>
                    <Button type='submit'>save</Button>
                </form>
            </div>
        </AppLayout>
    );
}
