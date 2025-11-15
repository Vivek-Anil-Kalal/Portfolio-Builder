import PropTypes from "prop-types";

const ButtonPrimary = ({ href, target = "_self", label, icon, classes }) => {
  if (href) {
    return (
    <a 
    href={href}
    target={target}
    className={`btn btn-primary ${classes ? classes : ""}`}
    >
        {label}
        {icon && <span className="material-symbols-rounded"
        aria-hidden="true">
            {icon}
        </span>}
    </a>
    );
  } else {
    return <button 
    className={`btn btn-primary ${classes ? classes : ""}`}>{label}
    {icon && <span className="material-symbols-rounded"
        aria-hidden="true">
            {icon}
        </span>}
    </button>
  }
};

ButtonPrimary.PropTypes = {
  href: PropTypes.string.isRequired,
  target: PropTypes.string,
  label: PropTypes.string.isRequired,
  icon: PropTypes.string,
  classes: PropTypes.string,
};


// ButtonOutline 

const ButtonOutline = ({ href, target = "_self", label, icon, classes,onClick }) => {
  if (href) {
    return (
    <a 
    href={href}
    target={target}
    className={`btn btn-outline ${classes ? classes : ""}`}
    >
        {label}
        {icon && <span className="material-symbols-rounded"
        aria-hidden="true">
            {icon}
        </span>}
    </a>
    );
  } else {
    return (
      <button
        onClick={onClick}  // ✅ THIS LINE IS IMPORTANT
        className={`btn btn-outline ${classes ? classes : ""}`}
      >
        {label}
        {icon && (
          <span className="material-symbols-rounded" aria-hidden="true">
            {icon}
          </span>
        )}
      </button>
    );
  }
};

ButtonOutline.PropTypes = {
  href: PropTypes.string.isRequired,
  target: PropTypes.string,
  label: PropTypes.string.isRequired,
  icon: PropTypes.string,
  classes: PropTypes.string,
};



export { ButtonPrimary ,ButtonOutline};
