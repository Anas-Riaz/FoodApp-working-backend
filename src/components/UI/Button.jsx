export default function Button({children, textOnly, className, ...props}){
    // const cssClasses = textOnly ? `text-btn ${className}` : `button`;
    let cssClasses = textOnly ? "text-btn" : "button";
    cssClasses += " " + className;
    return (
        <button className={cssClasses} {...props} >
            {children}
        </button>
    )
}