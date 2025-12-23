import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { dashboard, product, productCreate, productDestroy, productEdit } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { CheckCircle2Icon, Route } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: product().url,
    },
];
interface Product {
    id: number,
    name: string,
    price: number,
    description: string,
}


interface PageProps {
    flash: {
        message?: string,
    },
    products: Product[]
}

export default function index() {
    const { products, flash } = usePage<PageProps>().props;
    const { processing, delete: destroy } = useForm();
    const handleDelete = (id: number) => {
        if (confirm(`Do you want to delete a product - ${id}`)) {
            destroy(productDestroy({ product: id }).url);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="m-4">
                <div className="">
                    {flash.message && (
                        <Alert >
                            <CheckCircle2Icon />
                            <AlertTitle>Success!</AlertTitle>
                            <AlertDescription>
                                {flash.message}
                            </AlertDescription>
                        </Alert>
                    )}
                </div>
                {products.length > 0 ? (
                    <Table >
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.id}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{product.price}</TableCell>
                                    <TableCell>{product.description}</TableCell>
                                    <TableCell className="text-center space-x-4">
                                        <Link href={productEdit({ product: product.id }).url}><Button variant={'secondary'} >Edit</Button></Link>
                                        <Button disabled={processing} onClick={() => handleDelete(product.id)} variant={'destructive'}>Delete</Button>
                                    </TableCell>
                                </TableRow>
                            ))}

                        </TableBody>
                    </Table>
                ) : (
                    <div className="">not found</div>
                )}
                <div className="">
                    <Link href={productCreate().url}><Button>Create Product</Button></Link>
                </div>
            </div>

        </AppLayout >
    );
}
