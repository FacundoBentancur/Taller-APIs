async function obtenerUsuario() {
  try {
    const respuesta = await fetch("https://randomuser.me/api/");
    const datos = await respuesta.json();

    const usuario = datos.results[0];

    const nombreCompleto = `${usuario.name.first} ${usuario.name.last}`;
    const correo = usuario.email;
    const pais = usuario.location.country;

    console.log("Nombre completo:", nombreCompleto);
    console.log("Correo:", correo);
    console.log("País:", pais);

  } catch (error) {
    console.error("Error:", error);
  }
}

obtenerUsuario();
