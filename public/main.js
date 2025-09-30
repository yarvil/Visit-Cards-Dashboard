"use strict";

import { API_URL } from "../src/constants/api.js";
import DragAndDrop from "../src/helpers/DragAndDrop.js";
import Requests from "../src/helpers/Requests.js";

const dnd = new DragAndDrop(".visit-cards", ".card").init();
const login = new Requests(API_URL, "login");

login.loginRequest();
