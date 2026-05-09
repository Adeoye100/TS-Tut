// Exclude<U,V> -> Excludes assignable members of V to U
// Extract<U,V> -> Keep assignable members of U to V
// Nonnullable<T> -> Excludes null and undefined from T
// Optional<T> -> Excludes null and undefined from T
// Parameters<T> -> Extracts the parameters of T
// ReturnType<T> -> Extracts the return type of T
// InstanceType<T> -> Extracts the instance type of T
// ThisParameterType<T> -> Extracts the this type of T
// Omit<T,K> -> Omits members K from T
// Pick<T,K> -> Picks members K from T
// Required<T> -> Makes all properties in T required
// Partial<T> -> Makes all properties in T optional


    type EventType1 = "click" | "submit" | "hover" | "keydown" | "keyup";
    type EventType2 = Exclude<EventType1, "keydown" | "keyup">;

    function handleEvent(event: string) {
        console.log(event);
    }
    // handleEvent('keydown');

    type Action1 = "create" | "read" |"update" | "delete";
    type Action2 = Extract<Action1, "create" | "read">;

    function handleEvent1 (action: Action1) {
        console.log(action);
    }

    // handleEvent1('read');

type Nullable<T> = T | null | undefined;
    type MayeNumber = number | null | undefined;
    type CleanNumber = string | null | undefined;

    function cleanNumber(n: CleanNumber): number{
        return Number(n);
    }

    function square(num: CleanNumber){
        return cleanNumber(num)  * 2;
    }

    square('10');
    square(null);

type EventType3 = "click" | "submit";
type EventType4 = "click";
