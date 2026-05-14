let tasks = []

let completedTaskCount = 0

const showTasks = () => {
    if (tasks.length === 0) {
        console.log("Задачи отсутствуют")
        return
    }

    for (let i = 0; i < tasks.length; i++) {
        console.log(`title: ${tasks[i].title}, description: ${tasks[i].description}, isCompleted: ${tasks[i].isCompleted}, createdDate: ${tasks[i].createdDate}, completedDate: ${tasks[i].completedDate}`
        )
    }
}

const setTask = function (titleTask, descriptionTask) {
    if (typeof titleTask !== "string") {
        console.log("Неверный формат, должен быть текст");
        return;
    } else if (titleTask.trim() === "") {
        console.log("Ошибка, указаны одни пробелы");
        return;
    } else if (typeof descriptionTask !== "string") {
        console.log("Неверный формат, должен быть текст");
        return;
    } else if (descriptionTask.trim() === "") {
        console.log("Ошибка, указаны одни пробелы");
        return;
    }

    const newTask = {
        title: titleTask,
        description: descriptionTask,
        isCompleted: false,
        createdDate: new Date(),
        completedDate: null,
    }
    tasks.push(newTask)
    console.log(`Задача ${titleTask} успешно добавлена`)
}

function completeTask(index) {
    if (tasks[index] === undefined) {
        console.log("Задачи нет, ошибка завершения")
        return
    } else if (tasks[index].isCompleted === true) {
        console.log("Задача уже завершена")
        return
    }

        tasks[index].isCompleted = true
        tasks[index].completedDate = new Date()
        ++completedTaskCount
        console.log(`Задача выполнена, всего выполненных задач ${completedTaskCount}`)
}

function deleteTask(index) {
    if (tasks[index] === undefined) {
        console.log("Таска не найдена, ошибка удаления")
        return
    } else if (tasks[index].isCompleted === false) {
        const answer = confirm('Таска еще не выполнена, удалить?')
        if (answer) {
            tasks.splice(index, 1)
            console.log("Задача удалена")
            return;
        }
        console.log("Отмена удаления таски")
        return
    }
    tasks.splice(index, 1)
    console.log("Задача удалена")
}

const clearTasks = () => {
    if (tasks.length === 0) {
        console.log("Список задач уже пуст")
        return
    }

    tasks.splice(0, tasks.length)
    console.log("Список задач очищен")
}