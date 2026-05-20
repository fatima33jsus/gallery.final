$(document).ready(function () {

  $(".modal-open").click(function (e) {
    e.preventDefault();
    $("#loginModal").css("display", "flex");
  });

  $(".modal-close").click(function () {
    $("#loginModal").hide();
  });

  $("#loginModal").click(function (e) {
    if ($(e.target).is("#loginModal")) {
      $("#loginModal").hide();
    }
  });

  $(".modal-tab").click(function () {
    var tab = $(this).attr("data-tab");

    $(".modal-tab").removeClass("active");
    $(this).addClass("active");

    if (tab === "signin") {
      $("#signinForm").css("display", "");
      $("#registerForm").hide();
    } else {
      $("#signinForm").hide();
      $("#registerForm").css("display", "");
    }
  });

  function validateField(input, feedback) {
    var value = $(input).val().trim();
    var name = $(input).attr("name");

    if (value === "") {
      $(feedback).removeClass("valid").addClass("invalid");
      $(feedback).html("&#10007; This field is required");
      return false;
    }

    if (name === "email") {
      var pattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!pattern.test(value)) {
        $(feedback).removeClass("valid").addClass("invalid");
        $(feedback).html("&#10007; Enter a valid email");
        return false;
      }
    }

    if (name === "password" && value.length < 6) {
      $(feedback).removeClass("valid").addClass("invalid");
      $(feedback).html("&#10007; At least 6 characters");
      return false;
    }

    if (name === "confirm") {
      var password = $(input).closest("form").find('input[name="password"]').val();
      if (value !== password) {
        $(feedback).removeClass("valid").addClass("invalid");
        $(feedback).html("&#10007; Passwords do not match");
        return false;
      }
    }

    $(feedback).removeClass("invalid").addClass("valid");
    $(feedback).html("&#10003; Valid");
    return true;
  }

  $(".contact-form input, .contact-form textarea").on("input", function () {
    var feedback = $(this).siblings(".field-feedback");
    if (feedback.length) {
      validateField(this, feedback);
    }
  });

  $(".contact-form").submit(function (e) {
    e.preventDefault();
    var isValid = true;

    $(this).find("input, textarea").each(function () {
      var feedback = $(this).siblings(".field-feedback");
      if (feedback.length) {
        if (!validateField(this, feedback)) {
          isValid = false;
        }
      }
    });

    if (isValid) {
      $(this).trigger("reset");
      $(".field-feedback", this).removeClass("valid invalid").html("");
      alert("Message sent successfully!");
    }
  });

  $("#registerForm input").on("input", function () {
    var feedback = $(this).siblings(".field-feedback");
    if (feedback.length) {
      validateField(this, feedback);
    }
  });

  $("#registerForm").submit(function (e) {
    e.preventDefault();
    var isValid = true;

    $(this).find("input").each(function () {
      var feedback = $(this).siblings(".field-feedback");
      if (feedback.length) {
        if (!validateField(this, feedback)) {
          isValid = false;
        }
      }
    });

    if (isValid) {
      $(this).trigger("reset");
      $(".field-feedback", this).removeClass("valid invalid").html("");
      alert("Registration successful!");
      $(".modal-tab").first().click();
    }
  });

  $(".filter-btn").click(function () {
    var category = $(this).attr("data-filter");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".gallery-card").fadeIn(400);
    } else {
      $(".gallery-card").filter(function () {
        return $(this).attr("data-category") === category;
      }).fadeIn(400);

      $(".gallery-card").filter(function () {
        return $(this).attr("data-category") !== category;
      }).fadeOut(200);
    }
  });

  var crudData = [
    { id: 1, work: "The Birth of Venus", date: "1484-1486", type: "Mythological painting", subject: "Venus arriving at shore", significance: "One of the defining images of Renaissance beauty." },
    { id: 2, work: "Primavera", date: "Late 1470s-1480s", type: "Allegorical painting", subject: "Spring, love, and renewal", significance: "Shows Botticelli's richest mythological symbolism." },
    { id: 3, work: "Venus and Mars", date: "c. 1483", type: "Mythological painting", subject: "Love and war in uneasy balance", significance: "Combines elegance, humor, and classical subject matter." },
    { id: 4, work: "Map of Hell", date: "c. 1480s-1490s", type: "Drawing / illustration", subject: "Dante's Inferno", significance: "Expands the view of Botticelli beyond panel painting." },
    { id: 5, work: "Mystic Nativity", date: "1500-1501", type: "Religious painting", subject: "The Nativity with visionary symbolism", significance: "Shows the intensity of his late devotional style." },
    { id: 6, work: "Adoration of the Magi", date: "1475", type: "Religious painting", subject: "The Three Kings adoring the Christ Child", significance: "Early masterpiece showing Medici patronage." },
    { id: 7, work: "Madonna of the Magnificat", date: "c. 1481", type: "Religious painting", subject: "Virgin and Child with angels", significance: "A celebrated tondo of devotional grace." },
    { id: 8, work: "Calumny of Apelles", date: "c. 1494-1495", type: "Allegorical painting", subject: "False accusation and injustice", significance: "A late allegory reflecting moral anxiety in Florence." },
    { id: 9, work: "Pallas and the Centaur", date: "c. 1482", type: "Mythological painting", subject: "Wisdom taming wild instinct", significance: "Likely painted for a Medici wedding." },
    { id: 10, work: "Portrait with a Medal", date: "c. 1474-1475", type: "Portrait", subject: "Unknown man holding a medal of Cosimo", significance: "Unusual blend of portraiture and symbolic object." }
  ];

  var nextId = 11;
  var sortKey = "";
  var sortAsc = true;
  var searchTerm = "";

  function getFilteredData() {
    var data = crudData.slice();

    if (searchTerm) {
      var term = searchTerm.toLowerCase();
      data = $.grep(data, function (item) {
        return item.work.toLowerCase().indexOf(term) !== -1 ||
               item.date.toLowerCase().indexOf(term) !== -1 ||
               item.type.toLowerCase().indexOf(term) !== -1 ||
               item.subject.toLowerCase().indexOf(term) !== -1 ||
               item.significance.toLowerCase().indexOf(term) !== -1;
      });
    }

    if (sortKey) {
      data.sort(function (a, b) {
        var va = a[sortKey].toLowerCase();
        var vb = b[sortKey].toLowerCase();
        if (va < vb) return sortAsc ? -1 : 1;
        if (va > vb) return sortAsc ? 1 : -1;
        return 0;
      });
    }

    return data;
  }

  function renderTable(highlightId) {
    var data = getFilteredData();
    var $body = $("#crudBody");
    $body.empty();

    $.each(data, function (i, item) {
      var $row = $('<tr data-id="' + item.id + '">' +
        '<td>' + item.work + '</td>' +
        '<td>' + item.date + '</td>' +
        '<td>' + item.type + '</td>' +
        '<td>' + item.subject + '</td>' +
        '<td>' + item.significance + '</td>' +
        '<td class="crud-actions">' +
          '<button class="btn-edit" data-id="' + item.id + '">Edit</button>' +
          '<button class="btn-delete" data-id="' + item.id + '">Delete</button>' +
        '</td>' +
      '</tr>');

      if (highlightId && item.id === highlightId) {
        $row.addClass("row-highlight").hide();
      }

      $body.append($row);

      if (highlightId && item.id === highlightId) {
        $row.slideDown(400, function () {
          $(this).animate({ backgroundColor: "transparent" }, 1200);
        });
      }
    });

    if (data.length === 0) {
      $body.append('<tr><td colspan="6" class="empty-row">No works found.</td></tr>');
    }

    $(".sort-arrow").text("");
    if (sortKey) {
      $(".sortable[data-key=" + sortKey + "] .sort-arrow").text(sortAsc ? " ▲" : " ▼");
    }
  }

  if ($("#crudTable").length) {
    renderTable();
  }

  $("#crudSearch").on("input", function () {
    searchTerm = $(this).val().trim();
    renderTable();
  });

  $(".sortable").on("click", function () {
    var key = $(this).attr("data-key");
    if (sortKey === key) {
      sortAsc = !sortAsc;
    } else {
      sortKey = key;
      sortAsc = true;
    }
    renderTable();
  });

  $("#crudAddBtn").click(function () {
    $("#crudEditId").val("");
    $("#crudModalTitle").text("Add Work");
    $("#crudSubmitBtn").text("Add Work");
    $("#crudForm").trigger("reset");
    $("#crudForm .field-feedback").removeClass("valid invalid").html("");
    $("#crudModal").css("display", "flex").hide().slideDown(300);
  });

  $(document).on("click", ".btn-edit", function () {
    var id = parseInt($(this).attr("data-id"));
    var item = $.grep(crudData, function (d) { return d.id === id; })[0];
    if (!item) return;

    $("#crudEditId").val(id);
    $("#crudModalTitle").text("Edit Work");
    $("#crudSubmitBtn").text("Save Changes");
    $("#crudWork").val(item.work);
    $("#crudDate").val(item.date);
    $("#crudType").val(item.type);
    $("#crudSubject").val(item.subject);
    $("#crudSignificance").val(item.significance);
    $("#crudForm .field-feedback").removeClass("valid invalid").html("");
    $("#crudModal").css("display", "flex").hide().slideDown(300);
  });

  $(document).on("click", ".btn-delete", function () {
    var id = parseInt($(this).attr("data-id"));
    var $row = $(this).closest("tr");

    if (confirm("Are you sure you want to delete this work?")) {
      $row.fadeOut(400, function () {
        crudData = $.grep(crudData, function (d) { return d.id !== id; });
        $(this).remove();
        renderTable();
      });
    }
  });

  function validateCrudField(input) {
    var $input = $(input);
    var value = $input.val().trim();
    var $feedback = $input.siblings(".field-feedback");

    if (value === "") {
      $feedback.removeClass("valid").addClass("invalid").html("&#10007; Required");
      return false;
    }

    $feedback.removeClass("invalid").addClass("valid").html("&#10003; OK");
    return true;
  }

  $("#crudForm input, #crudForm select").on("input change", function () {
    validateCrudField(this);
  });

  $("#crudForm").submit(function (e) {
    e.preventDefault();
    var isValid = true;

    $(this).find("input[type!=hidden], select").each(function () {
      if (!validateCrudField(this)) {
        isValid = false;
      }
    });

    if (!isValid) return;

    var editId = $("#crudEditId").val();
    var entry = {
      work: $("#crudWork").val().trim(),
      date: $("#crudDate").val().trim(),
      type: $("#crudType").val(),
      subject: $("#crudSubject").val().trim(),
      significance: $("#crudSignificance").val().trim()
    };

    if (editId) {
      var idx = -1;
      $.each(crudData, function (i, d) {
        if (d.id === parseInt(editId)) { idx = i; return false; }
      });
      if (idx !== -1) {
        entry.id = crudData[idx].id;
        crudData[idx] = entry;
        renderTable(entry.id);
      }
    } else {
      entry.id = nextId++;
      crudData.push(entry);
      renderTable(entry.id);
    }

    $("#crudModal").slideUp(300, function () {
      $(this).hide();
    });
  });

  $("#crudModalClose").click(function () {
    $("#crudModal").slideUp(300, function () {
      $(this).hide();
    });
  });

  $("#crudModal").click(function (e) {
    if ($(e.target).is("#crudModal")) {
      $(this).slideUp(300, function () {
        $(this).hide();
      });
    }
  });

});
