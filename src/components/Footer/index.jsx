import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="container py-2">
        <div className="row">
          <div className="col-12 ">
            <p className="text-center text-white mb-0">
              &copy; {year} All Right Reseved By Ahmad
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
