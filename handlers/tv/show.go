package tv

import (
	"strconv"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	number, err := r.PathInt("room") // "0101" -> 101
	if err != nil {
		return web.Fail(err)
	}

	room, err := model.Query[models.Room]().WhereEq("number", number).First(r)
	if err != nil {
		return web.Fail(err)
	}

	label := strconv.FormatInt(room.Number, 10)

	return inertia.Render("Greeting", inertia.Props{
		"hotel": "HARRIS Hotel & Conventions Bekasi",
		"guest": room.Guest,
		"room":  label,
		"wifi":  inertia.Props{"ssid": "harris", "password": "Kamar" + label},
	})
}
