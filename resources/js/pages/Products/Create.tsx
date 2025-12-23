import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { dashboard, product, productCreate, productStore } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { time } from 'console';
import { AlertCircleIcon } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Product',
        href: productCreate().url,
    },
];

export default function Create() {


    const { data, setData, post, processing, errors } = useForm({
        name: '',
        price: 0,
        description: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log(data);
        post(productStore().url)

    }

    console.log(errors);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="w-8/12 p-4 ">
                <form className='space-y-4' onSubmit={handleSubmit}>
                    {/* display Error */}

                    {Object.keys(errors).length > 0 && (
                        <Alert variant={'destructive'}>
                            <AlertCircleIcon />
                            <AlertTitle>Error!</AlertTitle>
                            <AlertDescription>
                                <ul>
                                    {Object.entries(errors).map(([key,message]) => (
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
                    <Button type='submit'>Add Product</Button>
                </form>
            </div>
        </AppLayout>
    );
}
