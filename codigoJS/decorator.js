export default function decoratorUrgent(appointment) {
    return {...appointment, isUrgent: true, priority: "Alta"};
}