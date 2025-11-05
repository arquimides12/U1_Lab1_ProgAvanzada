import InputField from "./InputField";
import SelectField from "./SelectField";
import Button from "./Button";

export default function FilterBar({ search, onSearch, categoria, onCategoria, estado, onEstado, onNew }) {
  return (
    <div className="toolbar">
      <div style={{ flex: 2, minWidth: 220 }}>
        <InputField id="search" placeholder="Buscar por nombre…" value={search} onChange={onSearch} />
      </div>
      <div style={{ flex: 1, minWidth: 160 }}>
        <SelectField id="categoria" value={categoria} onChange={onCategoria}
          options={[
            { value: "programacion", label: "Programación" },
            { value: "datos", label: "Datos" },
            { value: "web", label: "Web" },
            { value: "otros", label: "Otros" },
          ]}
        />
      </div>
      <div style={{ flex: 1, minWidth: 160 }}>
        <SelectField id="estado" value={estado} onChange={onEstado}
          options={[
            { value: "activo", label: "Activo" },
            { value: "inactivo", label: "Inactivo" },
          ]}
        />
      </div>
      <div style={{ flex: 1, minWidth: 140 }}>
        <Button onClick={onNew}>Nuevo curso</Button>
      </div>
    </div>
  );
}