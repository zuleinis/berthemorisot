export const ThreeDGallery = () => {
  return (
    <section id="gallery" style={{ height: "150vh" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100vh",
          }}
        >
          <iframe
            style={{
              border: "none",
              width: "100%",
              height: "100%",
            }}
            src="https://e.fliphtml5.com/berthemorisot/qezz/index.html"
            title="Berthe Morisot's First Impressionist Exhibition Paintings"
            allowFullScreen={true}
          />
        </div>
      </div>
    </section>
  );
};
