
export const checkValidData = (email, password, name) => {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    const nameRegex = /^[a-zA-Z]+(?:\s[a-zA-Z]+)*$/;

    if (name !== undefined && !nameRegex.test(name.trim())) {
        return "Name must contain only letters and spaces";
    }

    if (!emailRegex.test(email)) {
        return "Invalid email address";
    }

    if (!passwordRegex.test(password)) {
        return "Password must be at least 8 characters long and contain both letters and numbers";
    }

    return null;
};
