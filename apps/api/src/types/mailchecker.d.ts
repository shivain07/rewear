declare module "mailchecker" {
    const mailchecker: {
        isValid(email: string): boolean;
    };

    export default mailchecker;
}
