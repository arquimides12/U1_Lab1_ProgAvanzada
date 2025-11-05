import { useLocalStorage } from "../hooks/useLocalStorage";
import { useMemo } from "react";
import Button from "../components/Button";
import Card from "../components/Card";
import FilterBar from "../components/FilterBar";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import DateField from "../components/DateField";
import Modal from "../components/Modal";


const initial = [
  { id: crypto.randomUUID(), nombre: "React Básico", categoria: "web", fechaInicio: "2025-11-10", modalidad: "enlinea", estado: "activo" },
  { id: crypto.randomUUID(), nombre: "Modelado de Datos", categoria: "datos", fechaInicio: "2025-11-15", modalidad: "presencial", estado: "inactivo" },
];

export default function CoursesPage() {
  // 1. Estados principales y filtros con useLocalStorage para persistencia
  const [items, setItems] = useLocalStorage("courses-items", initial); 
  const [open, setOpen] = useLocalStorage("courses-modal", false);

  const [search, setSearch] = useLocalStorage("courses-search", "");
  const [categoria, setCategoria] = useLocalStorage("courses-category", "");
  const [estado, setEstado] = useLocalStorage("courses-status", "");

  // Lógica de filtrado optimizada con useMemo
  const filtered = useMemo(() => {
    return items.filter(x =>
      (categoria ? x.categoria === categoria : true) &&
      (estado ? x.estado === estado : true) &&
      (search ? x.nombre.toLowerCase().includes(search.toLowerCase()) : true)
    );
  }, [items, categoria, estado, search]);

  // 2. Estados para el formulario con persistencia
  const [nombre, setNombre] = useLocalStorage("courses-name", "");
  const [cat, setCat] = useLocalStorage("courses-cat", "");
  const [fecha, setFecha] = useLocalStorage("courses-date", "");
  const [modalidad, setModalidad] = useLocalStorage("courses-modality", "");
  const [est, setEst] = useLocalStorage("courses-est", "");
  const [errors, setErrors] = useLocalStorage("courses-errors", {});

  // 3. Funciones de lógica
  function validate() {
    const e = {};
    if (!nombre || nombre.length < 3) e.nombre = "Mínimo 3 caracteres";
    if (!cat) e.categoria = "Seleccione una categoría";
    if (!fecha) e.fecha = "Seleccione fecha";
    if (!modalidad) e.modalidad = "Seleccione modalidad";
    if (!est) e.estado = "Seleccione estado";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function resetForm() {
    setNombre(""); setCat(""); setFecha(""); setModalidad(""); setEst(""); setErrors({});
  }

  function onSubmit() {
    if (!validate()) return;
    const newItem = { id: crypto.randomUUID(), nombre, categoria: cat, fechaInicio: fecha, modalidad, estado: est };
    setItems(prev => [newItem, ...prev]);
    setOpen(false);
    resetForm();
  }

  function remove(id) {
    setItems(prev => prev.filter(x => x.id !== id));
  }

  return (
    <div className="container">
      <h2>Gestor de Cursos</h2>
      
      {/* Barra de Filtros */}
      <FilterBar
        search={search} onSearch={setSearch}
        categoria={categoria} onCategoria={setCategoria}
        estado={estado} onEstado={setEstado}
        onNew={() => { setOpen(true); resetForm(); }} // Abre modal y limpia form
      />

      {/* Listado de Cursos */}
      {filtered.length === 0 ? (
        <div className="empty">No hay cursos que coincidan con el filtro.</div>
      ) : (
        <div className="grid">
          {filtered.map(c => (
            <Card key={c.id}
              title={c.nombre}
              meta={[`Cat: ${c.categoria}`, `Inicio: ${c.fechaInicio}`, `Mod: ${c.modalidad}`, `Est: ${c.estado}`]}
              actions={<Button variant="secondary" onClick={() => remove(c.id)}>Eliminar</Button>}
            >
              {/* Contenido adicional si se desea */}
            </Card>
          ))}
        </div>
      )}

      {/* Modal para Nuevo curso */}
      <Modal title="Nuevo curso" open={open} onClose={() => { setOpen(false); resetForm(); }}
        footer={<div className="row"><Button variant="secondary" onClick={() => { setOpen(false); resetForm(); }}>Cancelar</Button><Button onClick={onSubmit}>Guardar</Button></div>}
      >
        <div className="row" style={{ alignItems: "flex-start" }}>
          <div style={{ flex: 2 }}>
            <InputField id="nombre" label="Nombre" value={nombre} onChange={setNombre} error={errors.nombre} />
          </div>
          <div style={{ flex: 1 }}>
            <SelectField id="modalidad" label="Modalidad" value={modalidad} onChange={setModalidad}
              options={[{ value: "presencial", label: "Presencial" }, { value: "enlinea", label: "En línea" }]} />
            {errors.modalidad && <div className="error">{errors.modalidad}</div>}
          </div>
        </div>
        <div className="row">
          <div style={{ flex: 1 }}>
            <SelectField id="categoria" label="Categoría" value={cat} onChange={setCat}
              options={[{ value: "programacion", label: "Programación" }, { value: "datos", label: "Datos" }, { value: "web", label: "Web" }, { value: "otros", label: "Otros" }]} />
            {errors.categoria && <div className="error">{errors.categoria}</div>}
          </div>
          <div style={{ flex: 1 }}>
            <DateField id="fecha" label="Fecha de inicio" value={fecha} onChange={setFecha} />
            {errors.fecha && <div className="error">{errors.fecha}</div>}
          </div>
          <div style={{ flex: 1 }}>
            <SelectField id="estado" label="Estado" value={est} onChange={setEst}
              options={[{ value: "activo", label: "Activo" }, { value: "inactivo", label: "Inactivo" }]} />
            {errors.estado && <div className="error">{errors.estado}</div>}
          </div>
        </div>
      </Modal>
    </div>
  );
}