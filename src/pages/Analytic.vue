<template>
  <div class="flex justify-between items-center mb-5 px-5 pt-5">
    <h1 class="text-3xl font-bold">Productos</h1>

    <Dialog>
      <form>
        <DialogTrigger as-child>
          <Button class="w-[180px] h-[42px]" style="cursor: pointer;" variant="button">
            Agregar productos
          </Button>
        </DialogTrigger>

        <DialogContent class="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Agregar productos</DialogTitle>
          </DialogHeader>

          <div class="grid gap-4">
            <div class="grid gap-3">
              <Label>Nombre:</Label>
              <Input placeholder="Nombre"/>
            </div>
            <div class="grid gap-3">
              <Label>Marca:</Label>
              <Input placeholder="Marca"/>
            </div>
            <div class="grid gap-3">
              <Label>Categoria:</Label>
              <Input placeholder="Categoria"/>
            </div>
            <div class="grid gap-3">
              <Label>Descripción:</Label>
              <Textarea placeholder="Descripción"/>
            </div>
          </div>

          <DialogFooter>
            <Button type="submit">Agregar categoria</Button>
            <DialogClose as-child>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  </div>

  <div class="flex gap-2.5 relative top-[50px]">
    <h1 class="text-[24px] relative left-[20px]">Buscar producto:</h1>
    <InputGroup class="w-[460px] h-[38px] relative left-[20px] bottom-[0px]">
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        12 resultados
      </InputGroupAddon>
    </InputGroup>
  </div>

  <div>
    <p class="relative top-[90px] left-[20px] font-bold">Lista de productos:</p>
  </div>
  <div class="relative top-[120px] left-[20px]">

    <Table>
      <TableCaption>Lista de producto.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead class="w-[100px]">Nro°</TableHead>
          <TableHead>Nombre</TableHead>
          <TableHead>Marca</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead>Descripción</TableHead>
          <TableHead>Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>

          <TableCell class="font-medium">1</TableCell>
          <TableCell>Laptop</TableCell>
          <TableCell>ASUS</TableCell>
          <TableCell>Laptops</TableCell>
          <TableCell>Una laptop</TableCell>
          <TableCell class="flex gap-1.5 absolute bottom-[42px]">
            <Dialog class="relative cursor-pointer relative rigth-[20px] top-[20px]">
              <form>
                <DialogTrigger as-child>
                  <Button class="relative cursor-pointer relative rigth-[20px] top-[20px]" variant="button">
                    Editar
                  </Button>
                </DialogTrigger>
                <DialogContent class="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Editar producto</DialogTitle>
                  </DialogHeader>
                  <div class="grid gap-4">
                    <div class="grid gap-3">
                      <Label for="name-1">Nombre:</Label>
                      <Input id="name-1" name="name" default-value="Golosinas"/>
                    </div>
                    <div class="grid gap-3">
                      <Label for="name-1">Marca:</Label>
                      <Input id="name-1" name="name" default-value="ASUS"/>
                    </div>
                    <div class="grid gap-3">
                      <Label for="name-1">Categoria:</Label>
                      <Input id="name-1" name="name" default-value="Categoria"/>
                    </div>
                    <div class="grid gap-3">
                      <Label>Descripción:</Label>
                      <Textarea placeholder="Descripción" default-value="Descripcion"/>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Editar producto</Button>
                    <DialogClose as-child>
                      <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </form>
            </Dialog>
            <Button class="relative cursor-pointer rigth-[20px] top-[20px]" variant="destructive">Eliminar</Button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-vue-next';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
</script>