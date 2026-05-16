function Footer() {
  return (
    <div className="flex justify-between bg-violet-100 text-violet-400 p-2">
      <div>this is a demo-site</div>
      <div>
        made with <i className="fa-solid fa-heart text-red-600"></i> and
        <a href="https://tailwindcss.com" target="_blank" className="text-violet-500 mx-2 underline">
          {" "}
          tailwindCss
        </a>
      </div>
      <div>by gen2scribe</div>
    </div>
  );
}

export default Footer;
